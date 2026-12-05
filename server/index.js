require('dotenv').config();
const express = require('express');
const cors = require('cors');

const thaAdminRoutes = require('./routes/tha_admin');

const app = express();

app.set('json spaces', 2);
app.use(cors());
app.use(express.json());

app.use('/api/tha_admin', thaAdminRoutes);


const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`GISServer is running on port ${port}`);
});