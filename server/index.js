require('dotenv').config();
const express = require('express');
const cors = require('cors');

const thaAdminRoutes = require('./routes/tha_admin');

const app = express();

app.set('json spaces', 2);

// CORS configuration for Vercel
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://client-6g88whvvnys-artchaponghasas2026.vercel.app',
        /^https:\/\/.*\.vercel\.app$/  // Allow all Vercel preview deployments
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    optionsSuccessStatus: 200
}));

app.use(express.json());

app.get('/health', (_req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ ok: true });
});
app.get('/api/health', (_req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ ok: true });
});

// Vercel may strip the /api prefix before the request reaches Express.
app.use('/api/tha_admin', thaAdminRoutes);
app.use('/tha_admin', thaAdminRoutes);

module.exports = app;

if (require.main === module) {
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
        console.log(`GISServer is running on port ${port}`);
    });
}
