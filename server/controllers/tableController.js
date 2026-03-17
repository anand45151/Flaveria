const Table = require('../models/Table');

// @desc    Get all tables
// @route   GET /api/tables
// @access  Public
const getTables = async (req, res) => {
  try {
    const tables = await Table.find({});
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new table
// @route   POST /api/tables
// @access  Private/Admin
const addTable = async (req, res) => {
  const { name, category, capacity, price, rating, tag, image } = req.body;

  try {
    const table = new Table({
      name,
      category,
      capacity,
      price,
      rating,
      tag,
      image
    });

    const createdTable = await table.save();
    res.status(201).json(createdTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getTables,
  addTable,
};
