const verifyToken = require("../utils/verifyToken");



const authMiddleware = (req, res, next) => {
 try{
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("bearer")) {
        return res.status(401).json({
            success: false,
            message: "Access denied. Token is required..." 
        });
    }

    const token = authHeader.split("") [1];
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({
            success:false,
            message: "Invalid or expried token.."
        });
    }
    req.user = decoded;
    next();
 } catch (error) {
    return res.status(500).json ({
        success:false,
        message: "Authentication failed...."
    });
 }

};


module.exports = authMiddleware;