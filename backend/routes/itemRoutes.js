const express = require('express');
const Item = require('../models/Item');

const router = express.Router();

// create item
router.post('/', async (req, res) => {
  const { name, price } = req.body;

  const item = new Item({
    name,
    price
  });

  await item.save();
  res.json(item);
});

// list items
router.get('/', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

module.exports = router;
