const { readDb, writeDb } = require('../utils/db');

const getCart = (req, res) => {
  const db = readDb();
  res.json(db.cart);
};

const addToCart = (req, res) => {
  const productId = req.body.id;
  if (!productId) return res.status(400).json({ error: 'Product id is required' });

  const db = readDb();
  const product = db.items.find(item => item.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const cartItem = db.cart.find(item => item.id === productId);
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    db.cart.push({ ...product, quantity: 1 });
  }

  writeDb(db);
  res.status(201).json(db.cart);
};

const removeFromCart = (req, res) => {
  const productId = parseInt(req.params.id);
  const db = readDb();

  const index = db.cart.findIndex(item => item.id === productId);
  if (index === -1) return res.status(404).json({ error: 'Product not found in cart' });

  db.cart.splice(index, 1);
  writeDb(db);
  res.json(db.cart);
};

const updateCartQuantity = (req, res) => {
  const productId = parseInt(req.params.id);
  const { quantity } = req.body;
  if (quantity == null || quantity < 1) return res.status(400).json({ error: 'Quantity must be at least 1' });

  const db = readDb();
  const cartItem = db.cart.find(item => item.id === productId);
  if (!cartItem) return res.status(404).json({ error: 'Product not found in cart' });

  cartItem.quantity = quantity;
  writeDb(db);
  res.json(cartItem);
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQuantity
};
