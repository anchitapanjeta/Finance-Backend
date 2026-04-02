const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// connect DB
connectDB();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API running');
});

module.exports = app;