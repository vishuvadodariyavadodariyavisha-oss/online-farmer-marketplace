const bcryptjs = require('bcryptjs');
const jwt = require("jsonwebtoken");
const userTable = require('../modules/userSchema');
const APP_STATUS = require('../enum/status');
const { response } = require('express');
const Admin = require("../modules/adminSchema");

const orderTable = require("../modules/orderSchema");
const productTable = require('../modules/productSchema');
const Table = require('../modules/userSchema');
const feedbackTable = require('../modules/feedbackSchema');

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ success: false, message: "Admin not found" });
    }

    if (admin.password !== password) {
      return res.status(400).json({ success: false, message: "Invalid password" });
    }

    res.json({ success: true, admin });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

const getUsers = async (req,res)=>{
    try{
        const users= await userTable.find()
        res.status(200).json({
            success:true,
            message:"users fetched successfully",
            data:users
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }
}

const getUsersById = async(req,res)=>{
    try{
        let {userId} = req.params

        // let userData = await userTable.findById(userId);
        let userData = await userTable.findById({_id : userId})
        if(!userData){
            return res.status(404).json({
                status :APP_STATUS.FAILED,
                message :"user not found",
                error:"no user found with given ID"
            })
        }
            return res.status(200).json({
                status : APP_STATUS.SUCCESS,
                message : "Get user details successfully",
                data : userData
            })
    }catch(error){
        return res.status(500).json({
            data : null,
            message : "internal server error",
            error : error.message
        })
    }
}

const getUsersByEmail = async (req, res) => {
    try {
        const { userEmail } = req.body;

        if (!userEmail) {
            return res.status(400).json({
                status: APP_STATUS.FAILED,
                message: "Email is required",
                error: "Missing email in request body"
            });
        }

        const userData = await userTable.findOne({ email: userEmail });

        if (!userData) {
            return res.status(404).json({
                status: APP_STATUS.FAILED,
                message: "User not found",
                error: "No user found with given email"
            });
        }

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "Get user detail successfully",
            data: userData
        });
    } catch (error) {
        return res.status(500).json({
            status: APP_STATUS.FAILED,
            message: "Server error",
            error: error.message
        });
    }
};

const deleteUserById = async (req, res) => {
    try {
        let { userId } = req.params;

        let deletedUser = await userTable.findByIdAndDelete({_id: userId});

        if (!deletedUser) {
            return res.status(404).json({
                status: APP_STATUS.FAILED,
                message: "User not found",
                error: "No user found with given ID"
            });
        }

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "Deleted user successfully",
            data: deletedUser
        });
    } catch (error) {
        return res.status(500).json({
            data: null,
            message: "Internal server error",
            error: error.message
        });
    }
};

const updateUserById = async (req, res) => {
    try {
        let { userId } = req.params;
        let updateData = req.body;

        let existingUser = await userTable.findById({_id: userId});
        if (!existingUser) {
            return res.status(404).json({
                status: APP_STATUS.FAILED,
                message: "User not found",
                error: "No user found with given ID"
            });
        }

        let updatedUser = await userTable.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        );

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "User updated successfully",
            data: updatedUser
        });
    } catch (error) {
        return res.status(500).json({
            data: null,
            message: "Internal server error",
            error: error.message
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

const getProductById = async (req, res) => {
    try {
        const { productId } = req.params;

        const productData = await productTable.findOne({ _id: productId }); // not 'findone'

        if (!productData) {
            return res.status(404).json({
                status: APP_STATUS.FAILED,
                message: "Product not found",
                error: "No product found with given ID"
            });
        }

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "Product retrieved successfully",
            data: productData
        });

    } catch (error) {
        return res.status(500).json({
            status: APP_STATUS.FAILED,
            message: "Internal server error",
            error: error.message
        });
    }
};

const deleteProductById = async (req, res) => {
    try {
        const { productId } = req.params;

        const deletedProduct = await productTable.findOneAndDelete({ _id: productId });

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

const updateProductById = async (req,res)=>{
    try{
        const {productId} = req.params;
        const productData = req.body;
        const existProduct = await productTable.findOne({ _id: productId });

        if(!existProduct){
            return res.status(404).json({status:APP_STATUS.FAILED,message:"product id is not exist",error:"product id is not found"});
        }

        const updatedProduct = await productTable.findByIdAndUpdate(
            productId,
            productData,
            {new:true ,runValidators:true}
        )

        return res.status(200).json({status:APP_STATUS.SUCCESS,message:"data updates successfully",data:updatedProduct})
    }
    catch(error){
        return res.status(500).json({status:APP_STATUS.FAILED,message:"internal server error"})
    }
};

const getStats = async (req, res) => {
  try {
    const orders = await orderTable.countDocuments();
    const products = await productTable.countDocuments();
    const users = await userTable.countDocuments();
    const feedbacks = await feedbackTable.countDocuments();

    res.json({ orders, products, users, feedbacks });
  } catch (error) {
    res.status(500).json({ error: "Server Error"});
}
};

// GET orders by buyer
const getOrdersByBuyer =async (req, res) => {
try {
    const orders = await Order.find({ userId: req.params.buyerId })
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
    loginAdmin,
    getStats,
    getUsers,
   getUsersById,
//    getUsersByEmail,
    deleteUserById,
    updateUserById,
    getProducts,
//    getProductById,
    deleteProductById,
    updateProductById,
    getOrdersByBuyer
};
