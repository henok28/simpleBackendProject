const ProductModel = require("../models/productModel");

const createProduct = async (req, res) => {
  try {
    const product = await ProductModel.create(req.body);
    res.json({ product });
  } catch (error) {
    console.log(error);
    res.status(500).json({ err: error.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const product = await ProductModel.find();
    res.json({ product });
  } catch (error) {
    console.log(error);
    res.status(500).json({ err: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const searchedProduct = await ProductModel.findById(id);
    res.status(200).json({ data: searchedProduct });
  } catch (error) {
    res.status(500).json({ err: error.message });
  }
};

//updating
const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProduct)
      return res.status(404).json({ message: "Product Not Found" });
    res.status(200).json({ message: "Product Updated", updatedProduct });
  } catch (error) {
    res.status(500).json({ staus: "failed", error: error.message });
  }
};
//Deleting
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await ProductModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct)
      return res
        .status(404)
        .json({ status: "failed", message: "Product Not Found" });

    res.status(200).json({ staus: "success", message: "Product Deleted" });
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
