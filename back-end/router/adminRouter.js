const express = require('express');

const router = express.Router();

const adminController = require('../controller/adminController');
const orderController = require("../controller/orderController");

router.get("/getStats",async (req,res)=>{
    await adminController.getStats(req,res);
});

router.post("/loginAdmin",async(req,res)=>{
        await adminController.loginAdmin(req,res);
});

router.get("/getUsers",async (req,res)=>{
    await adminController.getUsers(req,res);
});

router.get("/usersById/:userId",async (req,res)=>{
    await adminController.getUsersById(req,res);
});

router.post("/usersByEmail",async(req,res)=>{
        await adminController.getUsersByEmail(req,res);
});

router.delete("/deleteUserById/:userId",async(req,res)=>{
        await adminController.deleteUserById(req,res);
});

router.put("/updateUserById/:userId", async (req, res) => {
    await adminController.updateUserById(req, res);
});

router.post("/getProducts",async(req,res)=>{
    await productController.getProducts(req,res);
});

router.get("/getProductById/:productId", async (req, res) => {
    await productController.getProductById(req, res);
});

router.delete("/deleteProductById/:productId",async(req,res)=>{
    await productController.deleteProductById(req,res);
});

router.put("/updateProductById/:productId" , async(req,res)=>{
    await productController.updateProductById(req,res);
});

// GET orders by buyer
router.get("/getOrdersByBuyer/:buyerId", async (req, res) => {
  await orderController.getOrdersByBuyer(req, res);
});

module.exports = router