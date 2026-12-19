// Gambit Academy - Assignment 1
// A web server built ONLY with Node.js built-in modules

const http = require('http'); //creates server
const fs = require('fs'); //reads files
const path = require('path');// builds fail paths

const PORT = process.env.PORT || 3000;

// Whitelist of allowed URLs -> file on disk + Content-Type.
// Only paths listed here can be served, so a user can never request
// arbitrary files (e.g. /../server.js) from the disk.
const routes = {
  '/': { file: path.join(__dirname, 'views', 'index.html'), type: 'text/html; charset=utf-8' },
  '/about': { file: path.join(__dirname, 'views', 'about.html'), type: 'text/html; charset=utf-8' },
  '/contact': { file: path.join(__dirname, 'views', 'contact.html'), type: 'text/html; charset=utf-8' },
  '/style.css': { file: path.join(__dirname, 'public', 'style.css'), type: 'text/css; charset=utf-8' },
};

const NOT_FOUND_FILE = path.join(__dirname, 'views', '404.html');

// Reads a file and sends it with the given status code and Content-Type.
// If the file cannot be read, responds with 500 Internal Server Error.
function sendFile(res, filePath, contentType, statusCode) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error(`Cannot read file ${filePath}: ${err.message}`);
      res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>500 - Internal Server Error</h1><p>The requested file could not be read.</p>');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  // Log every request: time, method and URL
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  // Only GET is supported by this static server
  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/html; charset=utf-8', Allow: 'GET' });
    res.end('<h1>405 - Method Not Allowed</h1><p>Only GET is supported.</p>');
    return;
  }

  // Take only the path part: "/about?x=1" -> "/about"
  let pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;

  // "/about/" and "/about" are the same page
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  // Own Object.hasOwn check prevents names like "/constructor" from matching
  const route = Object.hasOwn(routes, pathname) ? routes[pathname] : null;

  if (route) {
    sendFile(res, route.file, route.type, 200);
  } else {
    sendFile(res, NOT_FOUND_FILE, 'text/html; charset=utf-8', 404);
  }
});

server.listen(PORT, () => {
  console.log(`Gambit Academy server is running on http://localhost:${PORT}`);
});
