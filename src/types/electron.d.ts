export interface ElectronAPI {
  getSources: () => Promise<Electron.DesktopCapturerSource[]>;
  getAppPath: () => Promise<string>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
