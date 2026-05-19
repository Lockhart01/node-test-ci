const request = require('supertest');
const { createServer } = require('../../app');

test('GET /health responds with ok', async () => {
  const app = createServer();
  const res = await request(app).get('/health');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ ok: true });
});
