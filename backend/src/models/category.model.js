const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema({
    title:{type: String,required:true},
    category:{type:String,required: true},
    imageUrl:{type:String,required:true},
    blogId:[{type: mongoose.Schema.Types.ObjectId,ref:"Blog",required:true}],
    adminId: {type: mongoose.Schema.Types.ObjectId,ref:"Admin",required:true}
},{timestamps:true})

const categoryModel = mongoose.model("Category",categorySchema)

module.exports = categoryModel