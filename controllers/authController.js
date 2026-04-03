const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
  return res.status(400).json({ message: "All fields are required" });
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.send("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashedPassword
  });

  await user.save();

  res.send("User saved to DB");
};

const login = async(req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
  return res.status(400).json({ message: "Email and password are required" });
  }
  // user check
  const user = await User.findOne({ email });
  if (!user) {
    return res.send("User not found");
  }
  if (user.status === 'inactive') {
  return res.status(403).json({ message: "User is inactive" });
  }
  // password check
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.send("Invalid password");
  }

  const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

res.json({ message: "Login successful", token });
};

const getProfile = (req, res) => {
  res.send("Protected profile data");
};

module.exports = { register, login,getProfile };