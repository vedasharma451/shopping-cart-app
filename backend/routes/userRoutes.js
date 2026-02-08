const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// create user (signup)
router.post('/', async (req, res) => {
  const { username, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      username,
      password: hashedPassword
    });
    await user.save();
    res.json({ message: 'User created successfully' });
  } catch (err) {
    res.status(400).json({ message: 'User already exists' });
  }
});

// login user
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return res.status(400).json({ message: 'Invalid username/password' });
  }

  if (user.token) {
    return res
      .status(400)
      .json({ message: 'You cannot login on another device.' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid username/password' });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  user.token = token;
  await user.save();

  res.json({ token });
});

// logout user
router.post('/logout', async (req, res) => {
  const { userId } = req.body;

  const user = await User.findById(userId);
  if (user) {
    user.token = null;
    await user.save();
  }

  res.json({ message: 'Logged out successfully' });
});

// list users
router.get('/', async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

module.exports = router;
