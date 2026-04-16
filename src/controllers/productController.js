const Product = require("../models/Product");


// ================= ADD PRODUCT =================
exports.addProduct = async (req, res) => {
  try {
    const { name, price, description, image, sizes, stock } = req.body;

    const product = await Product.create({
      name,
      price,
      description,
      image,
      sizes,
      stock,
    });

    res.json({
      msg: "Product added successfully",
      product,
    });
  } catch (err) {
    res.status(500).json({ msg: "Error adding product" });
  }
};


// ================= GET ALL PRODUCTS =================
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching products" });
  }
};


// ================= GET SINGLE PRODUCT =================
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching product" });
  }
};