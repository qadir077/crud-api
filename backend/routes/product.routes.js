const express = require("express");
const router = express.Router();
const {createProduct, getAllProducts, getProductByID, updateUpdateProduct, deleteProduct} = require("../controllers/product.controller");


router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductByID);
router.patch("/:id", updateUpdateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;