const express = require('express');

const router = express.Router();

const userController = require('../controller/userController');

router.post("/userRegister", async (req, res) => {
    await userController.userRegister(req, res);
});

router.post("/userLogin", async (req, res) => {
    await userController.userLogin(req, res);
});

module.exports=router;