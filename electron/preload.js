const { contextBridge, ipcRenderer } = require("electron");
console.log("Preload script loaded");
// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld("api", {
  myName: "Oluegwu Chigozie",
  getAppPath: () => ipcRenderer.invoke("get-app-path"),
});
