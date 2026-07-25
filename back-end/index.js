require("dotenv").config();

const express = require("express");
const cors = require("cors");
require("./database/connetion");

const userRouter = require("./router/userRouter");
const adminRouter = require("./router/adminRouter");
const productRoute = require("./router/productRouter");
const cartRouter = require("./router/cartRouter");
const orderRouter = require("./router/orderRouter");
const feedbackRouter = require("./router/feedbackRouter");

const app = express();
const port = process.env.PORT || 8000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/upload", express.static("upload"));

// Routes
app.use("/registration", userRouter);
app.use("/api/registration", adminRouter);
app.use("/product", productRoute);
app.use("/api/admin", adminRouter);
app.use("/cart", cartRouter);
app.use("/order", orderRouter);
app.use("/feedback", feedbackRouter);

app.get("/", (req, res) => {
  res.send("API is working! Welcome to the backend.");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
