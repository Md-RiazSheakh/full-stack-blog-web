const mongoose = require("mongoose") 

const userSchema = new mongoose.Schema({
    fullName: {type:String,required:true},
    userName: {type:String,required:true},
    email: {type:String,required:true},
    password: {type:String,required:true},
    phone: {type:Number,required:true},
    imageUrl:{type:String,required:true},
    role:{type: String, default:"user"}
},{timestamps:true})

const userModel = mongoose.model("User",userSchema)

module.exports = userModel