const express = require('express');
const router = express.Router();
const cartController = require('../controller/cartController');

// Add item to cart
router.post("/addToCart", async (req, res) => {
    await cartController.addToCart(req, res);
});

// Get user cart by userId
router.get("/getUserCart/:userId", async (req, res) => {
    await cartController.getUserCart(req, res);
});

// Remove item from cart by productId
router.delete("/removeCartItem/:id", async (req, res) => {
    await cartController.removeCartItem(req, res);
});

// Update quantity of a product in cart by productId
router.put("/updateCartItem/:id", async (req, res) => {
    await cartController.updateCartItem(req, res);
});

module.exports = router;
