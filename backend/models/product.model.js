const mongoose = require("mongoose");



const productSchema = new mongoose.Schema({
        name: {
            type: String,
            required: [true, "Please enter product name"],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, "Please enter product price"],
        },
        description: {
            type: String,
            required: [true, "Please enter product description"],
        },
        category: {
            type: String,
            required: [true, "Please enter product category"],
        },
        quantity: {
            type: Number,
            required: [true, "Please enter product quantity"],
        },
        instock: {
            type: Boolean,
            default: true,
        },
    },

    {
        timestamps: true,
    }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;