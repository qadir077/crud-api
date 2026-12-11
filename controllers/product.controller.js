const Product = require("../models/product.model")

const createProduct = async (req, res) => {
    try {
        const product = await Product.insertMany(req.body);
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product,
        });
    }  catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({
            success: true,
            total:products.length,
            data: products,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getProductByID = async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                sucess: false,
                message: "Product not found",
            });
        }
        
        res.status(200).json({
            success: true,
            data: product,
            });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


const updateUpdateProduct = async (req, res) => {
    try {
        const {id} = req.params;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );
        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }


};


const deleteProduct = async (req, res) => {
    try {
    const {id} = req.params;
    const deleteProduct = await Product.findByIdAndDelete(id);

    if (!deleteProduct) {
        return res.status(404).json({
            sucess: false,
            message: "Product not found",
        });
    }

    res.status(200).json({
        sucess: true,
        message: "Product deleted successfully",
        });
    
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }


};


module.exports = {
    createProduct,
    getAllProducts,
    getProductByID,
    updateUpdateProduct,
    deleteProduct
};
