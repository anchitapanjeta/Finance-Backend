const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const authRoutes = require('./routes/authroutes'); 
const recordRoutes = require('./routes/recordRoutes');
const app = express();

connectDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);

app.get('/', (req, res) => {
  res.send('API running');
});

module.exports = app;