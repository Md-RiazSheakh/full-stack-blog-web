const blogModel = require("../models/blog.model")
const commentModel = require("../models/comment.model")
const jwt = require("jsonwebtoken")

async function getAllComment(req,res) {
    const allComment = await commentModel.find().populate("blogId")
    res.status(200).json({
        msg:"all comment find",
        comment:allComment
    })    
}

async function getCommentById(req,res) {
    const blo = req.params.id
    const getComment = await blogModel.findById({_id: blo})
    const getCommentPopu = await (await getComment.populate("comments")).populate({path:"comments.userId"})
    res.status(200).json({
        msg:"all comment find",
        comment:getCommentPopu
    })
}

async function commentCreate(req,res) {
    const {commentText,blogId} = req.body
    if (!commentText) {
        return res.status(400).json({
            msg:"please enter your comment"
        })
    }

    const userId = req.cookies.token ? jwt.verify(req.cookies.token,process.env.JWT_USER_SECRET)._id:null;

    const comment = await commentModel.create({
        commentText,blogId,userId
    })

    await blogModel.findByIdAndUpdate(
        blogId,
        {$push: {comments: comment._id}}
    )

    res.status(200).json({
        msg:"comment post successfully",
        comment:comment
    })
}

async function deleteComment(req,res) {
    const commentId = req.params.id
    const comment = await commentModel.findById(commentId)
    const commentDelete = await commentModel.deleteOne({_id: commentId})

    await blogModel.findByIdAndUpdate(
        comment.blogId,
        { $pull: { comments: comment._id } }
    )

    res.status(200).json({
        msg:"comment post successfully",
        comment:commentDelete
    })
}

async function countComment(req,res) {
    const count = await commentModel.find().countDocuments()
    res.status(200).json({
        msg:"count",
        count:count
    })
}

module.exports = {commentCreate,deleteComment,getAllComment,getCommentById,countComment}