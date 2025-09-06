const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');

const encryptPassword = (password) => {
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    return hashPassword
}

const verifyPassword = async (password, hashPassword) => {
    const isPasswordVerified = await bcrypt.compare(password.toString(), hashPassword);
    return isPasswordVerified
}

 const generateJwtToken = (userId,role) => {
    return jwt.sign({ userId ,role}, process.env.JWT_SECRET, { expiresIn: '7d' });
};




module.exports = {
    encryptPassword,
    verifyPassword,
    generateJwtToken
}
