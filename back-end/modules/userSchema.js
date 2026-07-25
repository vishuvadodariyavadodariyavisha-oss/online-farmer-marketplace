const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{type: String, required:true},
    email:{type:String,required:true},
    contact:{type:String,required:true},
    location:{type:String,required:true},
    password:{type:String,required:true},
    role:{type:String,required:true,enum: ["farmer", "buyer"]}
},{timestamps:true})

const userTable = mongoose.model("registration",userSchema);

module.exports = userTable;