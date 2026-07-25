const bcryptjs = require('bcryptjs');
const jwt = require("jsonwebtoken");
const userTable= require('../modules/userSchema');
const APP_STATUS = require('../enum/status');
const { response } = require('express');

const userRegister = async (req, res) => {
    try {
        const { name, email, contact, location, password, role} = req.body;

        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(password, salt);

        const checkEmail = await userTable.findOne({ email }); 
        if (checkEmail) {
            return res.status(400).json({ status: APP_STATUS.FAILED, message: "Email already exists" });
        }

        let userObj = {
            name,
            email,
            contact,
            location,
            password: hashPassword,
            role
        };// create user object 

        const newUser = await userTable.create(userObj);

        return res.status(200).json({ status: APP_STATUS.SUCCESS, message: "User registered successfully", data: newUser });//susscess reasponse

    } catch (error) {
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
};

const userLogin = async (req, res) => {
    try {
        let { email, password } = req.body;

        let TheUserObj = await userTable.findOne({ email });

        if (!TheUserObj) {
            return res.status(401).json({
                status: APP_STATUS.FAILED,
                message: "Invalid email",
                data: null
            });
        }

        let isMatch = await bcryptjs.compare(password, TheUserObj.password);
        if (!isMatch) {
            return res.status(401).json({
                status: APP_STATUS.FAILED,
                message: "Invalid password",
                data: null
            });
        }

        let SecretKey = process.env.JWT_SECRET_KEY;
        let payload = {
            email: TheUserObj.email,
            password: TheUserObj.password
        };

        if (payload && SecretKey) {
            jwt.sign(payload, SecretKey, {
                expiresIn: '1h',
            },(error, encoded) => {
                if (error) throw error;
                if (encoded) {
                    TheUserObj.tokens = encoded; 
                    TheUserObj.save();

                    return res.status(200).json({
                        status: APP_STATUS.SUCCESS,
                        message: "Login successfully",
                        data: TheUserObj,
                        token: encoded
                    });
                }
            });
        }
    } catch (error) {
        return res.status(500).json({ status: APP_STATUS.FAILED, message: "Internal Server Error" });
    }
};
module.exports = {
    userRegister,
    userLogin
}