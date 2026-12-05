require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
    ssl: {
        rejectUnauthorized: false,
    },
});

pool.connect().then((client) => {
    console.log('Connected to the database');
    client.release();
}).catch((err) => {
    console.error('Error connecting to the database', err);
});

module.exports = pool;
