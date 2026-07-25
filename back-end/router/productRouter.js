const express = require("express");
const router = express.Router();
const productController = require("../controller/productController");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "upload",
  filename: (req, file, cb) => {
    const pname = req.body.pname;
    const ext = path.extname(file.originalname);
    cb(null, pname + "_" + Date.now() + ext);
  }
});

const upload = multer({ storage });

router.post("/addProduct", upload.single('image'), async (req,res) => {
  await productController.addProduct(req,res);
});

router.get("/getProducts", async(req,res) => {
  await productController.getProducts(req,res);
});

router.get("/getProductsByUserId/:userId", async (req, res) => {
  await productController.getProductsByUserId(req, res);
});

router.delete("/deleteProductById/:id", async(req,res) => {
  await productController.deleteProductById(req,res);
});

router.get("/getProductById/:id", async (req, res) => {
  await productController.getProductById(req, res);
});

router.get("/getProductsByCategory", async (req,res) => {
  await productController.getProductsByCategory(req,res);
});

// ✅ New search route
router.get("/search", async (req, res) => {
  await productController.searchProducts(req, res);
});

router.put("/updateProductById/:id", async(req,res)=>{
    await productController.updateProductById(req,res);
})
module.exports = router;
