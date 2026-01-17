const express = require("express");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productControllers");

router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);

//updating
router.put("/:id", updateProduct);

//deleting
router.delete("/:id", deleteProduct);

module.exports = router;
