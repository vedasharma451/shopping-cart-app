const express = require('express');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const router = express.Router();

// add item to cart (create cart if not exists)
router.post('/', auth, async (req, res) => {
  const userId = req.user._id;
  const { itemId } = req.body;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({
      userId,
      items: []
    });
  }

  cart.items.push(itemId);
  await cart.save();

  res.json(cart);
});

// list carts
router.get('/', async (req, res) => {
  const carts = await Cart.find();
  res.json(carts);
});

module.exports = router;
