// Un-procrast-inator for Windows. A small, locked-down shell around the web app in ./app.
const { app, BrowserWindow, Menu, protocol, ipcMain, shell, session } = require('electron')
const path = require('node:path')
const fs = require('node:fs/promises')

const APP_DIR = path.join(__dirname, 'app')
const ORIGIN = 'app://local'
const TITLE = 'Un-procrast-inator'

// Everything the page loads comes from the app itself. AI calls go through the main process (see ai-fetch).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }])

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.setAppUserModelId('com.hfactor543.unprocrastinator')
  app.on('second-instance', () => {
    const w = BrowserWindow.getAllWindows()[0]
    if (w) {
      if (w.isMinimized()) w.restore()
      w.focus()
    }
  })
  app.whenReady().then(start)
  app.on('window-all-closed', () => app.quit())
}

/** Serve ./app under app://local/. Anything outside that folder is refused. */
async function serve(request) {
  try {
    const url = new URL(request.url)
    let rel = decodeURIComponent(url.pathname)
    if (rel === '/' || rel === '') rel = '/index.html'
    const file = path.normalize(path.join(APP_DIR, rel))
    if (file !== APP_DIR && !file.startsWith(APP_DIR + path.sep)) return new Response('Not found', { status: 404 })
    const data = await fs.readFile(file)
    return new Response(data, {
      status: 200,
      headers: { 'Content-Type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream', 'Content-Security-Policy': CSP },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}

const aborts = new Map()

/** AI requests. Only https, only from our own page, only plain text in and out. */
function registerIpc() {
  ipcMain.handle('ai-fetch', async (event, id, url, init) => {
    if (!event.senderFrame || !event.senderFrame.url.startsWith(ORIGIN + '/')) throw new Error('Not allowed')
    const u = new URL(String(url))
    if (u.protocol !== 'https:') throw new Error('Only https addresses are allowed')
    const method = init && init.method === 'POST' ? 'POST' : 'GET'
    const headers = {}
    for (const [k, v] of Object.entries((init && init.headers) || {})) if (typeof v === 'string') headers[k] = v
    const ac = new AbortController()
    aborts.set(id, ac)
    const timer = setTimeout(() => ac.abort(), 180_000)
    try {
      const res = await fetch(u, { method, headers, body: method === 'POST' && typeof init.body === 'string' ? init.body : undefined, signal: ac.signal })
      return { status: res.status, ok: res.ok, text: await res.text() }
    } finally {
      clearTimeout(timer)
      aborts.delete(id)
    }
  })
  ipcMain.on('ai-abort', (event, id) => {
    if (event.senderFrame && event.senderFrame.url.startsWith(ORIGIN + '/')) aborts.get(id)?.abort()
  })
}

function start() {
  protocol.handle('app', serve)
  registerIpc()
  Menu.setApplicationMenu(null)

  // Only notifications are allowed (for reminders). Camera, location and the rest are refused.
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(permission === 'notifications'))
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'notifications')

  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 380,
    minHeight: 560,
    title: TITLE,
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#111113',
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, webSecurity: true, backgroundThrottling: false },
  })
  win.webContents.on('page-title-updated', (e) => e.preventDefault())

  // The page may never navigate away or open new windows. Web links open in the browser instead.
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(ORIGIN + '/')) e.preventDefault()
  })
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })

  win.loadURL(ORIGIN + '/index.html')
}
