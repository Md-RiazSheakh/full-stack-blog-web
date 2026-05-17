const { default: mongoose } = require("mongoose");
const blogModel = require("../models/blog.model")
const categoryModel = require("../models/category.model")
const likeModel = require("../models/like.model")
const cloudinary = require('cloudinary').v2

cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.API_KEY, 
  api_secret: process.env.API_SECRET
});

async function getAllBlog(req,res) {
    const getBlog = await blogModel.find().populate("category")
    res.status(200).json({
        msg:"get all blog",
        blog:getBlog
    })
}

async function getBlogById(req,res) {
    const blogId = req.params.id
    const getBlog = await blogModel.findById({_id: blogId}).populate("category").populate("comments")
    res.status(200).json({
        msg:"get blog by id",
        blog:getBlog
    })
}

async function createBlog(req,res) {
    try {
        const {title,description,category} = req.body
        const imageFile = req.files?.imageUrl
        console.log(imageFile)
        if(!title || !description || !imageFile){
            return res.status(400).json({
                msg:"All fields are required"
            })
        }

        const cloudImage = await cloudinary.uploader.upload(imageFile.tempFilePath)
        console.log("Image uploaded:", cloudImage.secure_url)
        
        const blog = await blogModel.create({
            title,
            description,
            imageUrl:cloudImage.secure_url,
            category
        })

        await categoryModel.findByIdAndUpdate(
            category,
            { $push: { blogId: blog._id } }
        )

        res.status(200).json({
            msg:"blog create successfully",
            blog:blog
        })
    } catch(error) {
        console.log("Error:", error)
        res.status(500).json({
            msg:"Error creating blog",
            error: error.message
        })
    }
}

async function deleteBlog(req,res) {
    try {
        const blogId = req.params.id
        const blog = await blogModel.findById(blogId)
        
        if(!blog) {
            return res.status(404).json({
                msg:"Blog not found"
            })
        }

        // Extract public_id from Cloudinary URL for deletion
        if(blog.imageUrl) {
            const imageUrl = blog.imageUrl
            const imageArray = imageUrl.split('/')
            const imageName = imageArray[imageArray.length - 1]
            const publicId = imageName.split('.')[0]
            // Delete image from Cloudinary
            await cloudinary.uploader.destroy(publicId)
            console.log("Image deleted from Cloudinary:", publicId)
        }

        // Delete blog from database
        const deleteBlog = await blogModel.deleteOne({_id:blogId})

        if(!deleteBlog){
            return res.status(401).json({
                msg:"blog not delete"
            })
        }
        
        // // Remove blog reference from category
        await categoryModel.findByIdAndUpdate(
            blog.category,
            { $pull: { blogId: blogId } }
        )
        
        res.status(200).json({
            msg:"delete blog successfully",
            blog: deleteBlog
        })
    } catch(error) {
        console.log("Error deleting blog:", error)
        res.status(500).json({
            msg:"Error deleting blog",
            error: error.message
        })
    }
}

async function updateBlog(req,res) {
    try {
        const blogId = req.params.id
        const {title, description, category} = req.body
        const imageFile = req.files?.imageUrl
        console.log(imageFile)
        
        const blog = await blogModel.findById(blogId)
        
        if(!blog) {
            return res.status(404).json({
                msg:"Blog not found"
            })
        }

        let imageUrl = blog.imageUrl

        // If new image is provided, delete old one and upload new
        if(imageFile) {
            // Delete old image from Cloudinary
            if(blog.imageUrl) {
                const imageArray = blog.imageUrl.split('/')
                const imageName = imageArray[imageArray.length - 1]
                const publicId = imageName.split('.')[0]
                await cloudinary.uploader.destroy(publicId)
                console.log("Old image deleted:", publicId)
            }

            // Upload new image
            const cloudImage = await cloudinary.uploader.upload(imageFile.tempFilePath)
            imageUrl = cloudImage.secure_url
            console.log("New image uploaded:", imageUrl)
        }

        // Update blog
        const updatedBlog = await blogModel.findByIdAndUpdate(
            {_id: blogId},
            {
                $set: {
                    title: title || blog.title,
                    description: description || blog.description,
                    imageUrl: imageUrl,
                    category: category || blog.category
                }
            },
            {new: true}
        )

        res.status(200).json({
            msg:"update successfully",
            blog: updatedBlog
        })
    } catch(error) {
        console.log("Error updating blog:", error)
        res.status(500).json({
            msg:"Error updating blog",
            error: error.message
        })
    }
}

async function getAllBlogCount(req,res) {
    const blog = await blogModel.countDocuments()
    res.status(200).json({
        msg:"count blog successfully",
        count:blog
    })
}

async function topBlog(req,res) {
    const top = (await blogModel.find()).reverse().slice(0,5)
    res.status(200).json({
        msg:"count blog successfully",
        blog:top
    })
}

async function categoryBlog(req,res) {
    const categoryName = req.params.category;
    const cat = await blogModel.find({ category: categoryName });
    res.status(200).json({
        msg: "blogs filtered by category",
        blogs: cat
    });
}

async function latestBlog(req,res) {
    const n = parseInt(req.params.n);
    const latest = await blogModel.find().sort({ createdAt: -1 }).limit(isNaN(n) ? 5 : n);
    res.status(200).json({
        msg: "latest blogs",
        blogs: latest
    });
}

async function likeBlog(req,res) {
    const blogId = req.body.blog
    const user = req.user._id

    const isAlreadyLike = await likeModel.findOne({userId:user,blog:blogId})
    if (isAlreadyLike) {
        await likeModel.deleteOne({userId:user,blog:blogId})

        await blogModel.findByIdAndUpdate(blogId,{$inc: {likeCount: - 1}})

        return res.status(200).json({
            msg:"unlike blog post"
        })
    }

    const like = await likeModel.create({userId:user,blog:blogId})

    await blogModel.findByIdAndUpdate(blogId,{$inc: {likeCount:1}})
    res.status(200).json({
        msg:"user like blog post",
        like
    })
}

async function countBlog(req,res) {
    const blogCount = await blogModel.find().countDocuments()
    res.status(200).json({
        msg:"count blog",
        count:blogCount
    })
}

async function getLatestBlog(req,res) {
    const latestBlog = await (await blogModel.find().limit(2)).reverse()
    res.status(200).json({
        msg:"latest blog",
        latest:latestBlog
    })
}

async function getOtherBlog(req,res) {
    const blogId = req.params.blog
    const blog = await blogModel.find({_id:{$ne:blogId}})
    res.status(200).json({
        msg:"blog find other",
        OtherBlog:blog
    })
}

module.exports = {createBlog,getAllBlog,getBlogById,deleteBlog,updateBlog,getOtherBlog,getAllBlogCount,likeBlog,topBlog,categoryBlog,latestBlog,countBlog,getLatestBlog}