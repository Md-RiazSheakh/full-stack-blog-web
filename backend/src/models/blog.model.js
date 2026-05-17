const mongoose = require("mongoose")

const blogSchema = new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    imageUrl:{type:String,required:true},
    comments:[{type:mongoose.Schema.Types.ObjectId,ref:"Comment",required:true}],
    likeCount:{type:Number,default:0},
    category:{type:mongoose.Schema.Types.ObjectId,ref:"Category",required:true},
},{timestamps:true})

const blogModel = mongoose.model("Blog",blogSchema)

module.exports = blogModel