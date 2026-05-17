const mongoose = require("mongoose")

const likeSchema = new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    blog:{type:mongoose.Schema.Types.ObjectId,ref:"Blog",required:true}
},{timestamps:true})

const likeModel = mongoose.model("Like",likeSchema)

module.exports = likeModel