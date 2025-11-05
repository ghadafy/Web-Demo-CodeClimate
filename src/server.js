
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 8080;
const base = path.join(__dirname, '..', 'public');

const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

http.createServer((req, res) => {
  let filePath = path.join(base, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {'Content-Type': mime[path.extname(filePath)] || 'text/plain'});
    res.end(data);
  });
}).listen(port, () => console.log(`Server running on http://localhost:${port}`));
