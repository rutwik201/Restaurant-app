const Order = require("../models/Order");

// ✅ Create Order
exports.createOrder = async (req, res) => {
  const { items, total } = req.body;

  const order = new Order({
    userId: req.user.id,
    items,
    total
  });

  await order.save();

  res.json({ message: "Order saved successfully" });
};

// ✅ Get User Orders
exports.getOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id });
  res.json(orders);
};