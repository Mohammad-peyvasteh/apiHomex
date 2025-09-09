const { readDb } = require('../utils/db');

const getProducts = (req, res) => {
  const db = readDb();
  res.json(db.items);
};

module.exports = { getProducts };
