const { contextBridge, ipcRenderer } = require("electron");

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld("electronAPI", {
  login: (credentials) => ipcRenderer.invoke("login-attempt", credentials),
  navigateToDashboard: () => ipcRenderer.invoke("navigate-to-dashboard"),
  windowControl: (action) => ipcRenderer.invoke("window-control", action),
});
