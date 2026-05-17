const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    fullName: {type:String,required:true},
    userName: {type:String,required:true},
    email: {type:String,required:true},
    password: {type:String,required:true},
    phone: {type:Number,required:true},
    imageUrl:{type:String,required:true},
    role:{type: String, default:"admin"}
},{timestamps:true})

const adminModel = mongoose.model("Admin",adminSchema)

module.exports = adminModel