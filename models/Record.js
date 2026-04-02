const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  userId: String,
  amount: Number,
  type: String,   // income / expense
  category: String,
  date: Date,
  note: String
});

module.exports = mongoose.model('Record', recordSchema);