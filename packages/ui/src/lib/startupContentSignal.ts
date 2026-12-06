let reported = false;

export const reportStartupContentReady = (): void => {
  if (reported) return;
  reported = true;
  globalThis.window?.__MAGIO_STARTUP_CONTENT_READY__?.();
};
