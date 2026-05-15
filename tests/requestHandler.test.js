const { requestHandler } = require('../app');

function createMockReqRes() {
  const res = {
    statusCode: null,
    headers: {},
    body: '',
    _ended: false,
    writeHead(status, headers) {
      this.statusCode = status;
      this.headers = headers;
    },
    end(chunk) {
      if (chunk) this.body += chunk;
      this._ended = true;
    }
  };
  const req = {};
  return { req, res };
}

test('requestHandler responds with hello message', () => {
  const { req, res } = createMockReqRes();
  requestHandler(req, res);
  expect(res.statusCode).toBe(200);
  expect(res.headers['Content-Type']).toBe('text/plain');
  expect(res.body).toBe('Hello from node-test-ci\n');
  expect(res._ended).toBe(true);
});
