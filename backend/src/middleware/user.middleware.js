const jwt = require('jsonwebtoken');

exports.userMiddleware = (req,res,next)=>{
    try {
        const token = req.cookies?.token
        if (!token) {
            return res.status(400).json({
                msg:"token not here"
            })
        }
        const decode = jwt.verify(token,process.env.JWT_USER_SECRET)
        req.user = decode;
        next()
    } catch (error) {
        return res.status(400).json({
            msg:"Unauthorized: Invalid token"
        })
    }
}