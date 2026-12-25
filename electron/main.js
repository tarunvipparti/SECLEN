const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { app, BrowserWindow, Menu, shell } = require('electron');

const OUT_DIR = path.join(__dirname, '..', 'out');
const ICON_PATH = path.join(__dirname, '..', 'public', 'pwa-512x512.png');

const MIME_TYPES = {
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
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

let mainWindow = null;
let server = null;
let serverPort = null;

function isInsideOutDir(candidate) {
  const normalized = path.normalize(candidate);
  return normalized === OUT_DIR || normalized.startsWith(OUT_DIR + path.sep);
}

function resolveStaticFile(rawUrlPath) {
  let decoded = '/';
  try {
    decoded = decodeURIComponent(rawUrlPath || '/');
  } catch {
    return null;
  }

  const cleanRel = decoded.replace(/^\/+/, '');
  const baseCandidate = path.join(OUT_DIR, cleanRel);
  if (!isInsideOutDir(baseCandidate)) {
    return null;
  }

  const candidates = [
    baseCandidate,
    path.join(baseCandidate, 'index.html'),
    `${baseCandidate}.html`,
  ];

  for (const filePath of candidates) {
    if (!isInsideOutDir(filePath)) continue;
    try {
      const stat = fs.statSync(filePath);
      if (stat.isFile()) {
        return filePath;
      }
    } catch {
      // Try next candidate
    }
  }

  return null;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const httpServer = http.createServer((req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Method Not Allowed');
        return;
      }

      const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
      let filePath = resolveStaticFile(urlObj.pathname);
      let statusCode = 200;

      if (!filePath) {
        const notFoundPage = path.join(OUT_DIR, '404.html');
        if (fs.existsSync(notFoundPage)) {
          filePath = notFoundPage;
          statusCode = 404;
        } else {
          filePath = path.join(OUT_DIR, 'index.html');
          statusCode = 200;
        }
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Unable to read bundled app asset.');
          return;
        }
        res.writeHead(statusCode, {
          'Content-Type': contentType,
          'X-Content-Type-Options': 'nosniff',
        });
        if (req.method === 'HEAD') {
          res.end();
        } else {
          res.end(content);
        }
      });
    });

    httpServer.on('error', reject);
    httpServer.listen(0, '127.0.0.1', () => {
      const addr = httpServer.address();
      if (!addr || typeof addr === 'string') {
        reject(new Error('Failed to bind local desktop server.'));
        return;
      }
      server = httpServer;
      serverPort = addr.port;
      resolve(serverPort);
    });
  });
}

function isSafeExternalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function buildAppMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: 'about' },
              { type: 'separator' },
              { role: 'services' },
              { type: 'separator' },
              { role: 'hide' },
              { role: 'hideOthers' },
              { role: 'unhide' },
              { type: 'separator' },
              { role: 'quit' },
            ],
          },
        ]
      : []),
    {
      label: 'File',
      submenu: [isMac ? { role: 'close' } : { role: 'quit' }],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Home',
          accelerator: 'CmdOrCtrl+Shift+H',
          click: () => {
            if (mainWindow && serverPort) {
              mainWindow.loadURL(`http://127.0.0.1:${serverPort}/`);
            }
          },
        },
        {
          label: 'All Topics (A–Z)',
          accelerator: 'CmdOrCtrl+Shift+T',
          click: () => {
            if (mainWindow && serverPort) {
              mainWindow.loadURL(`http://127.0.0.1:${serverPort}/topics/`);
            }
          },
        },
        { type: 'separator' },
        { role: 'reload' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize' },
        { role: 'zoom' },
        ...(isMac ? [{ type: 'separator' }, { role: 'front' }] : [{ role: 'close' }]),
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow(port) {
  const win = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 920,
    minHeight: 620,
    title: 'SecLens — Cybersecurity & Ethical Hacking',
    backgroundColor: '#0F172A',
    icon: fs.existsSync(ICON_PATH) ? ICON_PATH : undefined,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });

  const appOrigin = `http://127.0.0.1:${port}`;

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url) && !url.startsWith(appOrigin)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  win.webContents.on('will-navigate', (event, targetUrl) => {
    if (!targetUrl.startsWith(appOrigin) && isSafeExternalUrl(targetUrl)) {
      event.preventDefault();
      shell.openExternal(targetUrl);
    }
  });

  win.on('closed', () => {
    mainWindow = null;
  });

  mainWindow = win;
  win.loadURL(`${appOrigin}/`);
}

app.setName('SecLens');

app.whenReady().then(async () => {
  try {
    const port = await startStaticServer();
    buildAppMenu();
    createWindow(port);
  } catch (err) {
    console.error('Failed to launch SecLens desktop server:', err);
    app.quit();
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0 && serverPort) {
      createWindow(serverPort);
    }
  });
});

app.on('before-quit', () => {
  if (server) {
    server.close();
    server = null;
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
