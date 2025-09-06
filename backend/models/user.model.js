const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        require: true,
        enum: ['admin', 'user'],
        default: 'user',
    },
    otp: {
        type: String
    },
    otpExpires: {
        type: Date
    },
    isverified: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);


module.exports = User;
