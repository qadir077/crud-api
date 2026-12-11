const express = require("express");
const app = express();
const productRoutes = require("./routes/product.routes");
const mobileRoutes = require("./routes/mobile.routes");
const userRoutes = require("./routes/user.routes");




app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/mobiles", mobileRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend API is running successfully!",
  });
});

module.exports = app;
