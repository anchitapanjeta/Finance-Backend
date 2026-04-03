const Record = require('../models/Record');

const createRecord = async (req, res) => {
  const { amount, type, category, date, note } = req.body;
  if (!amount || !type || !category) {
  return res.status(400).json({ message: "Amount, type and category are required" });
  }
  const record = new Record({
    userId: req.user.userId, // JWT se aayega
    amount,
    type,
    category,
    date,
    note
  });

  await record.save();

  res.send("Record created");
};
const getRecords = async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = { userId: req.user.userId };

    if (type) {
      filter.type = type;
    }

    if (category) {
      filter.category = category;
    }

    const records = await Record.find(filter).select('-__v');

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
const updateRecord = async (req, res) => {
  const { id } = req.params;
  const { amount, type, category, date, note } = req.body;

  const record = await Record.findOneAndUpdate(
    { _id: id, userId: req.user.userId },
    { amount, type, category, date, note },
    { new: true }
  );

  if (!record) {
    return res.send("Record not found");
  }

  res.json(record);
};
const deleteRecord = async (req, res) => {
  const { id } = req.params;

  const record = await Record.findOneAndDelete({
    _id: id,
    userId: req.user.userId
  });

  if (!record) {
    return res.send("Record not found");
  }

  res.send("Record deleted");
};
const getSummary = async (req, res) => {
const records = await Record.find({ userId: req.user.userId.toString() });
  let income = 0;
  let expense = 0;

  records.forEach(record => {
    if (record.type === 'income') {
      income += record.amount;
    } else {
      expense += record.amount;
    }
  });

  const balance = income - expense;

  res.json({ income, expense, balance });
};
module.exports = { createRecord, getRecords, updateRecord, deleteRecord ,getSummary};