const express = require('express');
const router = express.Router();
const productModel = require('../data/products');
const userModel = require('../data/users');

// =========================
// AUTH MIDDLEWARE
// =========================
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const user = token && userModel.verifyToken(token);
  if (!user) return res.status(401).json({ success: false });
  req.user = user;
  next();
};

// =========================
// GET ALL PRODUCTS
// =========================
router.get('/', (req, res) => {
  res.json({
    success: true,
    ...productModel.getAll(req.query)
  });
});

// =========================
// GET PRODUCTS OF CURRENT USER
// =========================
router.get('/user/my-products', authenticateToken, (req, res) => {
  res.json({
    success: true,
    data: productModel.getByUser(req.user.id)
  });
});

// =========================
// CREATE PRODUCT
// =========================
router.post('/', authenticateToken, (req, res) => {
  const product = productModel.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.status(201).json({
    success: true,
    data: product
  });
});

// =========================
// UPDATE PRODUCT
// =========================
router.put('/:id', authenticateToken, (req, res) => {
  const updated = productModel.update(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false });
  }

  res.json({
    success: true,
    data: updated
  });
});

// =========================
// DELETE PRODUCT
// =========================
router.delete('/:id', authenticateToken, (req, res) => {
  const deleted = productModel.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false });
  }

  res.json({ success: true });
});

// =========================
// GET PRODUCT BY ID (ОБОВʼЯЗКОВО В КІНЦІ)
// =========================
router.get('/:id', (req, res) => {
  const product = productModel.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false });
  }

  res.json({
    success: true,
    data: product
  });
});

module.exports = router;
