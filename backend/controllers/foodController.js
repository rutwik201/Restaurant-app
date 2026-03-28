const Food = require("../models/Food");

exports.getFoods = async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
};

exports.addFood = async (req, res) => {
  const food = new Food(req.body);
  await food.save();
  res.json(food);
};