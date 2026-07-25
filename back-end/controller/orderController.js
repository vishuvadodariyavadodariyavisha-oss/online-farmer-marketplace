const orderTable = require("../modules/orderSchema");
const ProductTable = require("../modules/productSchema");
const Cart = require("../modules/cartSchema");

// ================== CREATE ORDER ==================
const placeOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount, shippingAddress, billing, paymentMethod } = req.body;

    if (!userId || !items || items.length === 0 || !totalAmount || !shippingAddress) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    for (const item of items) {
      const product = await ProductTable.findById(item.productId);
      if (!product) return res.status(404).json({ error: `Product not found: ${item.productId}` });

      if (product.remain_quantity < item.qty) {
        return res.status(400).json({
          error: `Not enough stock for ${product.pname}. Available: ${product.remain_quantity}, Requested: ${item.qty}`
        });
      }

      product.remain_quantity -= item.qty;
      await product.save();
    }

    const order = new orderTable({
      userId,
      items: items.map((i) => ({
        productId: i.productId,
        qty: i.qty,
        price: i.price,
      })),
      totalAmount,
      shippingAddress,
      billing,
      paymentMethod: paymentMethod || "Cash on Delivery",
      status: "Pending",
      createdAt: new Date(),
    });

    await order.save();

    await Cart.updateOne({ userId }, { $set: { products: [] } });

    res.status(201).json({ message: " Order placed successfully & stock updated", order });
  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({ error: "Server error while placing order" });
  }
};

// ================== GET ALL ORDERS ==================
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderTable.find()
      .populate("userId")
      .populate("items.productId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================== GET ORDER BY ID ==================
const getOrderById = async (req, res) => {
  try {
    const order = await orderTable.findById(req.params.id)
      .populate("userId")
      .populate("items.productId");

    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================== UPDATE ORDER ==================
const updateOrder = async (req, res) => {
  try {
    const order = await orderTable.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order updated successfully", order });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ================== DELETE ORDER ==================
const deleteOrder = async (req, res) => {
  try {
    const order = await orderTable.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFarmerOrders = async (req, res) => {
  try {
    const farmerId = req.params.farmerId;

    const orders = await orderTable.find()
      .populate("userId", "name email role") 
      .populate({
        path: "items.productId",
        select: "pname price userId", //  farmerId from product
      });

    // Filter orders where product.userId == farmerId
    const farmerOrders = orders.filter(order =>
      order.items.some(item =>
        item.productId?.userId?.toString() === farmerId
      )
    );

    res.status(200).json(farmerOrders);
  } catch (err) {
    console.error("Error fetching farmer orders:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET orders by buyer
const getOrdersByBuyer = async (req, res) => {
  try {
    console.log("Buyer ID:", req.params.buyerId);

    const buyerId = req.params.buyerId;

    const orders = await orderTable.find({ userId: buyerId })
      .populate("items.productId")
      .populate("userId");

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching orders",
      error: err.message,
    });
  }
};

module.exports = {
  placeOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getFarmerOrders,
  getOrdersByBuyer
};
