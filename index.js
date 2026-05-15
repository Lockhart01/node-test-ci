const { createServer } = require('./app');
const port = process.env.PORT || 3000;

const server = createServer();

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
  });
}

module.exports = server;
