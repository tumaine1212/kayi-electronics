const router = require('express').Router();
const Order = require('../models/Order');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

// Place new order
router.post('/', async (req, res) => {
  try {
    const { customerName, customerPhone, customerEmail, items, total, note } = req.body;
    const order = await Order.create({ customerName, customerPhone, customerEmail, items, total, note });

    // Email notification to shop owner
    const itemList = items.map(i => `• ${i.name} ${i.storage || ''} x${i.qty} = ${i.price * i.qty} RWF`).join('\n');
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `🛒 New Order #${order._id} — ${customerName}`,
      text: `New order received!\n\nCustomer: ${customerName}\nPhone: ${customerPhone}\nEmail: ${customerEmail || 'N/A'}\n\nItems:\n${itemList}\n\nTotal: ${total.toLocaleString()} RWF\n\nNote: ${note || 'None'}`
    });

    // Confirmation email to customer
    if (customerEmail) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: customerEmail,
        subject: `✅ Order Confirmed — KAYI ELECTRONICS`,
        text: `Hello ${customerName},\n\nThank you for your order at KAYI ELECTRONICS!\n\nYour order:\n${itemList}\n\nTotal: ${total.toLocaleString()} RWF\n\nWe will contact you shortly on ${customerPhone}.\n\nKAYI ELECTRONICS — Kigali, Rwanda\n+250 786 696 102`
      });
    }

    res.status(201).json({ success: true, orderId: order._id });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all orders (admin)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update order status
router.patch('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
