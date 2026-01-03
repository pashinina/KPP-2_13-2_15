const express = require('express');
const router = express.Router();
const userModel = require('../data/users');

const generateToken = userId =>
  `fake-jwt-token-${userId}-${Date.now()}`;

const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const user = token && userModel.verifyToken(token);
  if (!user) return res.status(401).json({ success: false });
  req.user = user;
  next();
};

router.post('/register', (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ success: false });

  if (userModel.findByEmail(email))
    return res.status(400).json({ success: false });

  const user = userModel.create({ username, email, password });
  const token = generateToken(user.id);
  userModel.saveToken(user.id, token);

  res.status(201).json({ success: true, token, user });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = userModel.findByEmail(email);
  if (!user || !userModel.checkPassword(user, password))
    return res.status(401).json({ success: false });

  const token = generateToken(user.id);
  userModel.saveToken(user.id, token);

  const { password: _, ...safe } = user;
  res.json({ success: true, token, user: safe });
});

router.get('/profile', authenticateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

router.get('/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ success: false });
  res.json({ success: true, users: userModel.getAll() });
});

module.exports = router;
