require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
    ssl: process.env.CONNECTION_STRING ? { rejectUnauthorized: false } : false,
    max: 1,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
});

module.exports = pool;
