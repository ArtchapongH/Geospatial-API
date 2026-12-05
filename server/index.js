require('dotenv').config();
const express = require('express');
const cors = require('cors');

const thaAdminRoutes = require('./routes/tha_admin');

const app = express();

app.set('json spaces', 2);
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
    res.json({ ok: true });
});
app.get('/api/health', (_req, res) => {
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
