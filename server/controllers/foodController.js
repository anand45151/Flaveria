const FoodItem = require('../models/FoodItem');

// @desc    Get all food items
// @route   GET /api/food
// @access  Public
const getFoodItems = async (req, res) => {
  try {
    const foodItems = await FoodItem.find({});
    res.json(foodItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new food item
// @route   POST /api/food
// @access  Private/Admin
const addFoodItem = async (req, res) => {
  const { name, category, price, rating, time, tag, image, description } = req.body;

  try {
    const foodItem = new FoodItem({
      name,
      category,
      price,
      rating,
      time,
      tag,
      image,
      description
    });

    const createdItem = await foodItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getFoodItems,
  addFoodItem,
};
