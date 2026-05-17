const jwt = require("jsonwebtoken");

exports.authMiddleware = (req, res, next) => {
    // Check token in cookies first, then in headers
    let token = req.cookies?.token;
    if (!token) {
        token = req.headers.authorization?.split(" ")[1];
    }
    if (!token) {
        return res.status(401).json({ msg: "Unauthorized: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_ADMIN_SECRET);
        req.admin = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ msg: "Unauthorized: Invalid token" });
    }
};