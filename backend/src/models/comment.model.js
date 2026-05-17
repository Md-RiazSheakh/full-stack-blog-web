const mongoose = require("mongoose")

const commentSchem = new mongoose.Schema({
    commentText:{type:String,required:true},
    blogId:{type: mongoose.Schema.Types.ObjectId,ref:"Blog",required:true},
    userId: {type: mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true})

const commentModel = mongoose.model("Comment",commentSchem)

module.exports = commentModel