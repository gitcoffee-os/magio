export const canDriveBrowserPage = (): boolean => (
  Boolean(globalThis.window?.__MAGIO_ELECTRON__)
);
