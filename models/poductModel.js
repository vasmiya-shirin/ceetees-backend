const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name:{ type: String, required: true },
  category: { type: String, required: true },
  price: Number,
  description: { type: String },
  image: {
      type: String, // Cloudinary image URL
      default: "", // Default empty string
    },
  stock: Number
});

module.exports = mongoose.model("Product", productSchema);