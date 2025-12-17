const Products = require("../Models/product.model");

const generateProducts = async (req, res) => {
  const { name, description, price } = req.body;

  if(!name || !description ||!price ){
    return res.status(400).json({ msg: "All Fields are required" });
  }

  const product = await Products.findOne({ name });

  if (product) {
    return res.status(205).json({ msg: "Product already exist" });
  }

  const newProduct = await Products.create({
    name,
    description,
    price,
  });

  return res.status(200).json({ msg: "product generated!", newProduct });
};

const getProducts = async (req, res) => {
  const products = await Products.find();

  if (!products) {
    return res.send("No product found");
  }

  return res.status(200).json({ msg: "product fetched!", products });
};

const getonlyProduct = async (req, res) => {
  const productId = req.params.id;
  const product = await Products.findById(productId);

  if (!product) {
    return res.send("No product found");
  }

  return res.status(200).json({ msg: "product fetched!", product });
};

const updateProducts = async (req, res) => {
  const { name, description, price } = req.body;
  const productId = req.params.id;

  if (!name || !description || !price) {
    return res.status(500).json({ msg: "All Fields are required" });
  }

  const newProduct = await Products.findByIdAndUpdate(productId, {
    name: name,
    description: description,
    price: price,
  });

  return res.status(200).json({ msg: "product updated!", newProduct });
};

const deleteProducts = async (req, res) => {
  const productId = req.params.id;

  const newProduct = await Products.findByIdAndDelete(productId);

  return res.status(200).json({ msg: "product deleted!", newProduct });
};

module.exports = {
  generateProducts,
  getProducts,
  getonlyProduct,
  updateProducts,
  deleteProducts,
};
