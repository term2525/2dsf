const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>Welcome to Node.js Server</h1><p>Request processed successfully at URL: ' + req.url + '</p>');
});

server.listen(port, hostname, () => {
  console.log(`Server is listening on http://${hostname}:${port}`);
});