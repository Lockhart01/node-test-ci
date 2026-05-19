const { Client } = require('pg');

test('connects to Postgres via DATABASE_URL and runs SELECT 1', async () => {
  const connectionString = process.env.DATABASE_URL;
  expect(connectionString).toBeDefined();

  const client = new Client({ connectionString });
  await client.connect();

  const res = await client.query('SELECT 1 AS result');
  expect(res.rows[0].result).toBe(1);

  await client.end();
}, 20000);
