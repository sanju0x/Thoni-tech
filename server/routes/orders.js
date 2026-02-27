const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'No items in order' });

    const productIds = items.map(i => i.product);
    const products = await Product.find({ _id: { $in: productIds }, isActive: true });

    if (products.length !== items.length) return res.status(400).json({ error: 'Some products are unavailable' });

    const orderItems = items.map(item => {
      const product = products.find(p => p._id.toString() === item.product);
      return { product: product._id, name: product.name, price: product.price, quantity: item.quantity || 1 };
    });

    const totalAmount = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const user = await User.findById(req.user._id);

    if (user.balance < totalAmount) return res.status(400).json({ error: 'Insufficient balance' });

    user.balance -= totalAmount;

    const order = await Order.create({ user: req.user._id, items: orderItems, totalAmount, status: 'completed' });

    user.purchases.push(order._id);
    await user.save();

    await Product.updateMany(
      { _id: { $in: productIds } },
      { $inc: { sold: 1 } }
    );

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/my', isAuthenticated, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name images slug category')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', isAdmin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'username avatar discordId')
      .populate('items.product', 'name')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id/status', isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({ order });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
