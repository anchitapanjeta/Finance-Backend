const Record = require('../models/Record');

const createRecord = async (req, res) => {
  const { amount, type, category, date, note } = req.body;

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
  const records = await Record.find({ userId: req.user.userId });

  res.json(records);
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
module.exports = { createRecord, getRecords, updateRecord, deleteRecord };