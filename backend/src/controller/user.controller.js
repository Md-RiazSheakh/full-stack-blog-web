const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");
const adminModel = require("../models/admin.model");
const cloudinary = require('cloudinary').v2

cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.API_KEY, 
  api_secret: process.env.API_SECRET
});

async function registerUser(req,res) {
    try{
    const {fullName,userName,email,password,phone} = req.body;
    const imageFile = req.files?.imageUrl

    if (!fullName,!userName,!email,!password,!phone,!imageFile) {
        return res.status(401).json({
            msg:"all field are required"
        })
    }
    const cloudImage = await cloudinary.uploader.upload(imageFile.tempFilePath)

    const alreadyEmail = await userModel.findOne({email})
    if (alreadyEmail) {
        return res.status(401).json({
            msg:"user already exists"
        })
    }

    const hashPassword = await bcrypt.hash(password,10)
    
    const user = await userModel.create({
        fullName,userName,email,password:hashPassword,imageUrl:cloudImage.secure_url,phone
    })

    const token = jwt.sign({
        _id: user._id
    },process.env.JWT_USER_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        msg:"user created successfully",
        user:{
            _id: user._id,
            email: user.email,
            userName: user.userName
        }
    })
    }catch(error){
        return res.status(401).json({
            msg:"this is innternal error by register user",
            error:error
        })
    }
    
}

async function loginUser(req,res) {
    try{
    const {email,password} = req.body;

    const user = await userModel.findOne({email})
    if (!user) {
        return res.status(400).json({
            msg:"user not exsits"
        })
    }

    const comparePassword = await bcrypt.compare(password,user.password)
    if (!comparePassword) {
        return res.status(400).json({
            msg:"passowrd not match"
        })
    }

    const token = await jwt.sign({
        _id: user._id
    },process.env.JWT_USER_SECRET)

    res.cookie("token",token)
    res.cookie("userName",user.userName)
    res.cookie("imageUrl",user.imageUrl)

    res.status(200).json({
        msg:"user login successfully",
        user:{
            _id: user._id,
            email: user.email,
            userName: user.userName,
            imageUrl:user.imageUrl
        }
    })
    }catch(error){
        return res.status(401).json({
            msg:"this is innternal error by login user",
            error:error
        })
    }
}

async function logoutUser(req,res) {
    res.clearCookie("token")
    res.status(200).json({
        msg:"user logout successfully"
    })
}

async function registerAdmin(req,res) {
    try{
    const {fullName,userName,email,password,phone} = req.body;

    if (!fullName,!userName,!email,!password,!phone) {
        return res.status(401).json({
            msg:"all field are required"
        })
    }

    const alreadyEmail = await adminModel.findOne({email})
    if (alreadyEmail) {
        return res.status(401).json({
            msg:"user already exists"
        })
    }

    const hashPassword = await bcrypt.hash(password,10)
    
    const admin = await adminModel.create({
        fullName,userName,email,password:hashPassword,phone
    })

    const token = jwt.sign({
        _id: admin._id
    },process.env.JWT_ADMIN_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        msg:"admin created successfully",
        admin:{
            _id: admin._id,
            email: admin.email,
            userName: admin.userName
        }
    })
    }catch(error){
        return res.status(401).json({
            msg:"this is innternal error by register admin",
            error:error
        })
    }
    
}

async function loginAdmin(req,res) {
    try{
    const {email,password} = req.body;

    const admin = await adminModel.findOne({email})
    if (!admin) {
        return res.status(400).json({
            msg:"admin not exsits"
        })
    }

    const comparePassword = await bcrypt.compare(password,admin.password)
    if (!comparePassword) {
        return res.status(400).json({
            msg:"passowrd not match"
        })
    }

    const token = await jwt.sign({
        _id: admin._id
    },process.env.JWT_ADMIN_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        msg:"admin login successfully",
        admin:{
            _id: admin._id,
            email: admin.email,
            userName: admin.userName
        }
    })
    }catch(error){
        return res.status(401).json({
            msg:"this is innternal error by login admin",
            error:error
        })
    }
}

async function logoutAdmin(req,res) {
    res.clearCookie("token")
    res.status(200).json({
        msg:"admin logout successfully"
    })
}

module.exports = {registerUser,loginUser,logoutUser,registerAdmin,loginAdmin,logoutAdmin}