const categoryModel = require("../models/category.model");
const jwt = require("jsonwebtoken");
const cloudinary = require("cloudinary").v2

cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.API_KEY, 
  api_secret: process.env.API_SECRET
});

async function getAllCategory(req,res) {
    const getCate = await categoryModel.find()
    res.status(200).json({
        msg:"get all category successfully",
        category:getCate
    })
}

async function getCategoryById(req,res) {
    const categoryId = req.params.id
    const getCate = await categoryModel.findById({_id:categoryId})
    res.status(200).json({
        msg:"get all category successfully",
        category:getCate
    })
}

async function addCategory(req,res) {
    const { title, category } = req.body;
    const imageFile = req.files?.imageUrl

    if (!title || !category || !imageFile) {
        return res.status(400).json({
            msg:"All fields are required"
        })
    }

    const cloudImage = await cloudinary.uploader.upload(imageFile.tempFilePath)

    const adminId = req.cookies.token ? jwt.verify(req.cookies.token, process.env.JWT_ADMIN_SECRET)._id : null;
    const Cat = await categoryModel.create({
        title,
        category,
        adminId,
        imageUrl: cloudImage.secure_url
    })

    res.status(200).json({
        msg:"category create successfully",
        category:Cat
    })
}

async function deleteCategory(req,res) {
    const categoryId = req.params.id
    const category = await categoryModel.findById({_id:categoryId})

    if(category.imageUrl){
        const imageUrl = category.imageUrl;
        const imageSplite = imageUrl.split("/")
        const imageArray = imageSplite[imageSplite.length - 1]
        const publicId = imageArray.split(".")[0]

        await cloudinary.uploader.destroy(publicId)
    }

    const deleteCate = await categoryModel.deleteOne({_id:categoryId})
    res.status(200).json({
        msg:"delete category successfully",
        category:deleteCate
    })
}

async function updateCategory(req,res) {
    const categoryId = req.params.id
    const {title,category} = req.body
    const imageFile = req.files?.imageUrl
    const categoryI = await categoryModel.findById({_id:categoryId})

    if (!categoryId) {
        return res.status(400).json({
            msg:"category id is required"
        })
    }

    let imageUrl = categoryI.imageUrl

    if(imageFile){
        if (categoryI.imageUrl) {
            const imageSplite = categoryI.imageUrl.split("/")
            const imageArray = imageSplite[imageSplite.length - 1]
            const publicId = imageArray.split(".")[0]

            await cloudinary.uploader.destroy(publicId)
        }

        const cloudinaryImage = await cloudinary.uploader.upload(imageFile.tempFilePath)
        imageUrl = cloudinaryImage.secure_url
    }

    const updateCate = await categoryModel.findByIdAndUpdate({_id:categoryId},{
        $set:{
            category: category || categoryI.category,
            title: title || categoryI.title,
            imageUrl: imageUrl
        }
    })
    res.status(200).json({
        msg:"update category successfully",
        category:updateCate
    })
}

async function getCountCategory(req,res) {
    const countCatgeory = await categoryModel.find().countDocuments()
    res.status(200).json({
        msg:"count category",
        count:countCatgeory
    })
}

async function getLatestCategory(req,res) {
    const latestCategory = await (await categoryModel.find().limit(2)).reverse()
    res.status(200).json({
        msg:"latest category",
        latest:latestCategory
    })
}

module.exports = {addCategory,getAllCategory,getCategoryById,deleteCategory,updateCategory,getCountCategory,getLatestCategory}