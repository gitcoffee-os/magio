const { contextBridge, ipcRenderer, webUtils } = require('electron');

const eventListeners = new Map();

const readArgValue = (name) => {
  const prefix = `${name}=`;
  const entry = process.argv.find((value) => typeof value === 'string' && value.startsWith(prefix));
  if (!entry) {
    return '';
  }
  return entry.slice(prefix.length);
};

const localOrigin = readArgValue('--magio-local-origin');
const devUiOrigin = readArgValue('--magio-dev-ui-origin');
const apiBaseUrl = readArgValue('--magio-api-base-url');
const clientToken = readArgValue('--magio-client-token');
const runtimeHeadersRaw = readArgValue('--magio-runtime-headers');
const homeDirectory = readArgValue('--magio-home');
const macosMajorRaw = readArgValue('--magio-macos-major');
const macosMajor = Number.parseInt(macosMajorRaw, 10);
const trayEnabled = process.platform !== 'darwin' || readArgValue('--magio-tray-enabled') !== '0';
const nativeFrame = readArgValue('--magio-native-frame') === '1';

const currentOrigin = (() => {
  try {
    return typeof location !== 'undefined' ? location.origin : '';
  } catch {
    return '';
  }
})();
const isLocalPage = currentOrigin !== 'null'
  && (currentOrigin === 'magio-ui://app'
  || (localOrigin && currentOrigin === localOrigin)
  || (devUiOrigin && currentOrigin === devUiOrigin));

if (localOrigin) {
  contextBridge.exposeInMainWorld('__MAGIO_LOCAL_ORIGIN__', localOrigin);
}

if (apiBaseUrl) {
  contextBridge.exposeInMainWorld('__MAGIO_API_BASE_URL__', apiBaseUrl);
}

if (clientToken && isLocalPage) {
  contextBridge.exposeInMainWorld('__MAGIO_CLIENT_TOKEN__', clientToken);
}

if (currentOrigin === 'magio-ui://app') {
  contextBridge.exposeInMainWorld('__MAGIO_READ_RUNTIME_CONFIG__', () => ipcRenderer.sendSync('magio:read-runtime-config'));
  contextBridge.exposeInMainWorld('__MAGIO_TAKE_BOOT_SESSION_STATUS__', () => ipcRenderer.sendSync('magio:take-boot-session-status'));
  contextBridge.exposeInMainWorld('__MAGIO_STARTUP_CONTENT_READY__', () => ipcRenderer.send('magio:startup-content-ready'));
}

const relayHostId = readArgValue('--magio-relay-host-id');
const runtimeKey = readArgValue('--magio-runtime-key');
if (runtimeKey) contextBridge.exposeInMainWorld('__MAGIO_RUNTIME_KEY__', runtimeKey);
if (relayHostId && isLocalPage) {
  contextBridge.exposeInMainWorld('__MAGIO_RELAY_HOST_ID__', relayHostId);
}

if (readArgValue('--magio-explicit-runtime') === '1') {
  contextBridge.exposeInMainWorld('__MAGIO_EXPLICIT_RUNTIME__', true);
}

if (runtimeHeadersRaw && isLocalPage) {
  try {
    const runtimeHeaders = JSON.parse(runtimeHeadersRaw);
    if (runtimeHeaders && typeof runtimeHeaders === 'object' && Object.keys(runtimeHeaders).length > 0) {
      contextBridge.exposeInMainWorld('__MAGIO_RUNTIME_HEADERS__', runtimeHeaders);
    }
  } catch {
  }
}

if (isLocalPage && homeDirectory) {
  contextBridge.exposeInMainWorld('__MAGIO_HOME__', homeDirectory);
}

if (Number.isFinite(macosMajor) && macosMajor > 0) {
  contextBridge.exposeInMainWorld('__MAGIO_MACOS_MAJOR__', macosMajor);
}

contextBridge.exposeInMainWorld('__MAGIO_ELECTRON__', {
  runtime: 'electron',
  arch: process.arch,
  trayEnabled,
  nativeFrame,
});

contextBridge.exposeInMainWorld('__MAGIO_PLATFORM__', process.platform);

const isStartupSplash = (() => {
  try {
    return location.protocol === 'data:' || location.pathname === '/__splash';
  } catch {
    return false;
  }
})();
if (!isStartupSplash && ipcRenderer.sendSync('magio:take-safe-start') === true) {
  contextBridge.exposeInMainWorld('__MAGIO_SAFE_START__', true);
}


const addListener = (event, handler) => {
  const listeners = eventListeners.get(event) || new Set();
  listeners.add(handler);
  eventListeners.set(event, listeners);

  return () => {
    const current = eventListeners.get(event);
    if (!current) {
      return;
    }
    current.delete(handler);
    if (current.size === 0) {
      eventListeners.delete(event);
    }
  };
};

const dispatchNativeEvent = (event, detail) => {
  const listeners = eventListeners.get(event);
  if (listeners) {
    for (const listener of listeners) {
      try {
        listener({ payload: detail });
      } catch (error) {
        console.error(`[electron:preload] listener failed for ${event}:`, error);
      }
    }
  }

  try {
    const domEvent = detail === undefined
      ? new Event(event)
      : new CustomEvent(event, { detail });
    window.dispatchEvent(domEvent);
  } catch (error) {
    console.error(`[electron:preload] failed to dispatch DOM event ${event}:`, error);
  }
};

ipcRenderer.on('magio:emit', (_evt, payload) => {
  if (!payload || typeof payload !== 'object') {
    return;
  }

  const event = typeof payload.event === 'string' ? payload.event : '';
  if (!event) {
    return;
  }

  dispatchNativeEvent(event, payload.detail);
});

const relayDevTunnelPorts = new Map();
let relayDevTunnelHandler = null;
ipcRenderer.on('magio:relay-dev-tunnel-connect', (event, payload) => {
  if (!isLocalPage || !payload || typeof payload.connectionId !== 'string' || !event.ports?.[0]) return;
  const port = event.ports[0];
  relayDevTunnelPorts.set(payload.connectionId, port);
  const spaceId = payload.spaceId ?? null;
  port.onmessage = (messageEvent) => relayDevTunnelHandler?.({
    connectionId: payload.connectionId,
    remotePort: payload.remotePort,
    spaceId,
    message: messageEvent.data,
  });
  port.start();
  relayDevTunnelHandler?.({ connectionId: payload.connectionId, remotePort: payload.remotePort, spaceId, message: { type: 'connect' } });
});

const desktopBridge = {
  invoke: (cmd, args) => ipcRenderer.invoke('magio:invoke', cmd, args || {}),
  openDialog: (options) => ipcRenderer.invoke('magio:dialog:open', options || {}),
  grantFileAccess: (filePath) => ipcRenderer.invoke('magio:file:grant-existing', filePath),
  listen: async (event, handler) => addListener(event, handler),
  pathForFile: (file) => webUtils.getPathForFile(file),
};

if (isLocalPage) {
  desktopBridge.openExternal = (url) => ipcRenderer.invoke('magio:invoke', 'desktop_open_external_url', { url });
  desktopBridge.pickThemeFile = () => ipcRenderer.invoke('magio:invoke', 'desktop_pick_theme_file', {});
  if (process.platform === 'linux') {
    desktopBridge.clipboard = {
      readSelection: () => ipcRenderer.invoke('magio:invoke', 'desktop_clipboard_read_selection', {}),
      writeSelection: (text) => ipcRenderer.invoke('magio:invoke', 'desktop_clipboard_write_selection', { text }),
    };
  }
  desktopBridge.relayDevTunnelListen = (handler) => {
    relayDevTunnelHandler = typeof handler === 'function' ? handler : null;
  };
  desktopBridge.relayDevTunnelPost = (connectionId, message) => {
    relayDevTunnelPorts.get(connectionId)?.postMessage(message);
    if (message?.type === 'close') relayDevTunnelPorts.delete(connectionId);
  };
}

contextBridge.exposeInMainWorld('__MAGIO_DESKTOP__', desktopBridge);
