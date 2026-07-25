const express = require("express");
const router = express.Router();

const orderController = require("../controller/orderController");

// Create Order
router.post("/placeOrder", async (req, res) => {
  await orderController.placeOrder(req, res);
});

// Get All Orders
router.get("/getAllOrders", async (req, res) => {
  await orderController.getAllOrders(req, res);
});

// Get Order by ID
router.get("/getOrder/:id", async (req, res) => {
  await orderController.getOrderById(req, res);
});

// Update Order
router.put("/updateOrder/:id", async (req, res) => {
  await orderController.updateOrder(req, res);
});

// Delete Order
router.delete("/deleteOrder/:id", async (req, res) => {
  await orderController.deleteOrder(req, res);
});

router.get("/farmer/:farmerId", async(req,res)=>{
  await orderController.getFarmerOrders(req,res);
});

// GET orders by buyer
router.get("/getOrdersByBuyer/:buyerId", async (req, res) => {
  await orderController.getOrdersByBuyer(req, res);
});


module.exports = router;
