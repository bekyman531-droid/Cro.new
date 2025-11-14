const { Pool } = require('pg');

const DEFAULT_DATABASE_URL = 'postgres://postgres:postgres@localhost:5432/bingx';

const connectionString = process.env.DATABASE_URL || DEFAULT_DATABASE_URL;
const useSSL = process.env.PGSSL === 'true';

const pool = new Pool({
  connectionString,
  max: Number(process.env.PG_POOL_MAX || 10),
  idleTimeoutMillis: Number(process.env.PG_IDLE_TIMEOUT || 30000),
  ssl: useSSL ? { rejectUnauthorized: false } : undefined
});

pool.on('error', (err) => {
  console.error('Unexpected database error:', err);
});

module.exports = pool;
