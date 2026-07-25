const express = require('express');
const router = express.Router();

const userController = require('../controller/usercontroller');

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === "image/jpeg" ||
            file.mimetype === "image/png" ||
            file.mimetype === "image/jpg"
        ) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG & PNG images allowed"), false);
        }
    }
});


router.post(
    '/userRegister',
    upload.single('image'),
    userController.userRegister
);

router.post(
    '/userLogin',
    userController.userLogin
);

module.exports = router;
