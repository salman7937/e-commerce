const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"]
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0
        },
        stock: {
            type: Number,
            default: 0
        },
        description: {
            type: String,
            default: ''
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);