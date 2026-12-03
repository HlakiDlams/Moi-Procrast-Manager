const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('desktop', {
  platform: process.platform,
  /** Make an https request from the main process (no browser restrictions). Resolves { status, ok, text }. */
  fetch: (id, url, init) => ipcRenderer.invoke('ai-fetch', id, url, init),
  abort: (id) => ipcRenderer.send('ai-abort', id),
})
