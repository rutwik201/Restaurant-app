const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// ✅ Connect DB
connectDB();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/foods", require("./routes/foodRoutes"));
app.use("/api/auth", require("./routes/authRoutes")); // 🔥 NEW
app.use("/api/orders", require("./routes/orderRoutes")); // 🔥 NEW
const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});