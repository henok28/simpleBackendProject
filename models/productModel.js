const mongoose = require("mongoose");

const productSchma = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name of Product is required"],
      unique: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
    },
    price: {
      type: Number,
      required: [true, "Product Must have a price"],
    },
    image: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchma);

module.exports = Product;
