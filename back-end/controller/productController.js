const mongoose = require("mongoose");
const APP_STATUS = require('../enum/status');
const productTable = require('../modules/productSchema');



const addProduct = async (req, res) => {
  try {
    const { pname, category, price, quantity, description, userId } = req.body;

    // check all required fields
    if (!pname || !category || !price || !quantity || !description || !req.file || !userId) {
      return res.status(400).json({
        status: APP_STATUS.FAILED,
        message: "All fields are required",
      });
    }

    const image = req.file.filename;

    const newProduct = await productTable.create({
      pname,
      category,
      price,
      quantity,
      remain_quantity:quantity,
      image,
      description,
      userId
    });

    return res.status(200).json({
      status: APP_STATUS.SUCCESS,
      message: "Product added successfully",
      data: newProduct,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: APP_STATUS.FAILED,
      message: "Internal server error",
    });
  }
};

const getProducts = async (req,res)=>{
    try{
        const products = await productTable.find()

        return res.status(200).json({status:APP_STATUS.SUCCESS, message:"products get successfully", data:products});
    }
    catch(error){
        return res.status(500).json({status:APP_STATUS.FAILED,message:"internal server error"})
    }
};
// Get Products by User (Farmer)
const getProductsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const productData = await productTable.find({ userId });

    if (!productData || productData.length === 0) {
      return res.status(404).json({
        status: APP_STATUS.FAILED,
        message: "No products found for this user",
      });
    }

    return res.status(200).json({
      status: APP_STATUS.SUCCESS,
      message: "Products retrieved successfully",
      data: productData,
    });
  } catch (error) {
    return res.status(500).json({
      status: APP_STATUS.FAILED,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deleteProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await productTable.findOneAndDelete({ _id: id });

        if (!deletedProduct) {
            return res.status(404).json({
                status: APP_STATUS.FAILED,
                message: "Product not found",
                error: "No product found with given ID"
            });
        }

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "Product deleted successfully",
            data: deletedProduct
        });

    } catch (error) {
        return res.status(500).json({
            status: APP_STATUS.FAILED,
            message: "Internal server error",
            error: error.message
        });
    }
};

// Get single product by Id
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productTable.findById(id);

    if (!product) {
      return res.status(404).json({
        status: APP_STATUS.FAILED,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      status: APP_STATUS.SUCCESS,
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      status: APP_STATUS.FAILED,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.query;
    let filter = {};

    if (category) {
      // Case-insensitive search
      filter.category = { $regex: category, $options: "i" };
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ... baki functions same

// ✅ Search Products (by name or category)
const searchProducts = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === "") {
      return res.status(400).json({
        status: APP_STATUS.FAILED,
        message: "Search query is required"
      });
    }

    // 🔍 Search in product name + category
    const products = await productTable.find({
      $or: [
        { pname: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } }
      ]
    });

    if (products.length === 0) {
      return res.status(404).json({
        status: APP_STATUS.SUCCESS,
        message: "No products found",
        data: []
      });
    }

    return res.status(200).json({
      status: APP_STATUS.SUCCESS,
      message: "Products fetched successfully",
      data: products
    });

  } catch (error) {
    return res.status(500).json({
      status: APP_STATUS.FAILED,
      message: "Internal server error",
      error: error.message
    });
  }
};
const updateProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const { pname, price, quantity } = req.body;

    const product = await productTable.findById(id);
    if (!product) {
      return res.status(404).json({
        status: APP_STATUS.FAILED,
        message: "Product not found",
      });
    }

    // Update only the allowed fields
    if (pname !== undefined) product.pname = pname;
    if (price !== undefined) product.price = price;
    if (quantity !== undefined) {
      product.quantity = quantity;
      product.remain_quantity = quantity; // update remaining quantity
    }

    await product.save();

    return res.status(200).json({
      status: APP_STATUS.SUCCESS,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: APP_STATUS.FAILED,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  addProduct,
  getProducts,
  getProductsByUserId,
  deleteProductById,
  getProductById,
  getProductsByCategory,
  searchProducts,   // ✅ new export
  updateProductById
};
