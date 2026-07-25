const Cart = require("../modules/cartSchema");

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || !quantity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Create new cart
      cart = new Cart({
        userId,
        products: [{ productId, quantity }],
      });
    } else {
      // Check if product already exists
      const existingProduct = cart.products.find(
        (p) => p.productId.toString() === productId
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        cart.products.push({ productId, quantity });
      }
    }

    await cart.save();
    res.status(201).json({ message: "Product added to cart", cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get user cart
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ userId }).populate("products.productId");

    res.status(200).json(cart || { userId, products: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Remove product from cart
const removeCartItem = async (req, res) => {
  try {
    const { userId } = req.body; // Keep userId in body
    const { id: productId } = req.params;

    if (!userId) return res.status(400).json({ message: "UserId is required" });

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.products = cart.products.filter(
      (p) => p.productId.toString() !== productId
    );

    await cart.save();
    res.status(200).json({ message: "Item removed", cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update quantity of product
const updateCartItem = async (req, res) => {
  try {
    const { userId, action } = req.body; // action = "increment" or "decrement"
    const { id: productId } = req.params;

    if (!userId || !action) return res.status(400).json({ message: "UserId and action are required" });

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const product = cart.products.find(
      (p) => p.productId.toString() === productId
    );
    if (!product) return res.status(404).json({ message: "Product not found in cart" });

    if (action === "increment") {
      product.quantity += 1;
    } else if (action === "decrement") {
      product.quantity -= 1;
      if (product.quantity < 1) {
        cart.products = cart.products.filter(
          (p) => p.productId.toString() !== productId
        );
      }
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    await cart.save();
    res.status(200).json({ message: "Cart updated", cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addToCart,
  getUserCart,
  removeCartItem,
  updateCartItem,
};
