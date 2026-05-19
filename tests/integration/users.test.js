const request = require('supertest');
const { createServer, pool } = require('../../app');

beforeAll(async () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL must be set for integration tests');
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL
    );
  `);
});

afterEach(async () => {
  await pool.query('TRUNCATE users RESTART IDENTITY;');
});

afterAll(async () => {
  await pool.query('DROP TABLE IF EXISTS users;');
  await pool.end();
});

test('POST /users creates a user and GET /users returns it', async () => {
  const app = createServer();

  const user = { name: 'Integration User', email: 'int@example.com' };
  const postRes = await request(app).post('/users').send(user).expect(201);
  expect(postRes.body).toHaveProperty('id');
  expect(postRes.body.name).toBe(user.name);

  const getRes = await request(app).get('/users').expect(200);
  expect(Array.isArray(getRes.body)).toBe(true);
  expect(getRes.body.length).toBe(1);
  expect(getRes.body[0].email).toBe(user.email);
}, 20000);
