const bcryptjs = require('bcrypt');
const jwt = require("jsonwebtoken");
const userTable = require('../models/userSchema');
const APP_STATUS = require('../enum/status');

const userRegister = async (req, res) => {
    try {
        const { first_name, last_name, email, password, contact } = req.body;

        const existingUser = await userTable.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                status: APP_STATUS.FAILED,
                message: "Email already exists"
            });
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const userObj = {
            first_name,
            last_name,
            email,
            password: hashedPassword,
            contact,
            image: req.file ? req.file.path : null
        };

        const newUser = await userTable.create(userObj);

        return res.status(201).json({
            status: APP_STATUS.SUCCESS,
            message: "User registered successfully",
            data: newUser
        });

    } catch (error) {
        return res.status(500).json({
            status: APP_STATUS.FAILED,
            message: "Internal server error"
        });
    }
};

const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userTable.findOne({ email });
        if (!user) {
            return res.status(401).json({
                status: APP_STATUS.FAILED,
                message: "Invalid email"
            });
        }

        const isPasswordMatch = await bcryptjs.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                status: APP_STATUS.FAILED,
                message: "Invalid password"
            });
        }

        const payload = {
            userId: user._id,
            email: user.email
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            status: APP_STATUS.SUCCESS,
            message: "Login successfully",
            token: token,
            data: {
                _id: user._id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                contact: user.contact,
                image: user.image
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: APP_STATUS.FAILED,
            message: "Internal server error"
        });
    }
};

module.exports = {
    userRegister,
    userLogin
};
