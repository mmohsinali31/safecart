const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json()); // lets us read JSON sent from the frontend

// routes will be added here later, e.g.:
 app.use('/api/auth', require('./routes/authRoutes'));
 app.use('/api/scan', require('./routes/scanRoutes'));

module.exports = app;