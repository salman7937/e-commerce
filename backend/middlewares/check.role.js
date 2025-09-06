const User = require('../models/user.model');

const checkRole = async (req, res, next) => {
    const userId = req.user.userId

    if (!userId) {
        return res.status(401).json({
            message: "not authorized",
            success: false
        })
    }

    const user = await User.findById(userId)
    if (!user) {
        return res.status(404).json({
            message: "user not found",
            success: false
        })
    }
    if (user.role !== 'admin') {
        return res.status(403).json({
            message: "you dont have permission",
            success: false
        })
    }
    req.user=user
    next()
}
module.exports = checkRole;