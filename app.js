const http = require('http');

const requestHandler = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from node-test-ci\n');
};

const createServer = () => http.createServer(requestHandler);

module.exports = { requestHandler, createServer };
