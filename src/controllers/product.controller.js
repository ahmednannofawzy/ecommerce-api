const productService = require('../services/product.service');

function listProducts(req, res, next) {
  try {
    const data = productService.getAllProducts();
    res.status(200).json({ count: data.length, data });
  } catch (err) {
    next(err);
  }
}

function getProduct(req, res, next) {
  try {
    const product = productService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
}

function addProduct(req, res, next) {
  try {
    const created = productService.createProduct(req.body);
    res.status(201).json({ message: 'Product created', data: created });
  } catch (err) {
    next(err);
  }
}

function editProduct(req, res, next) {
  try {
    const updated = productService.updateProduct(req.params.id, req.body);
    res.status(200).json({ message: 'Product updated', data: updated });
  } catch (err) {
    next(err);
  }
}

function removeProduct(req, res, next) {
  try {
    const deleted = productService.deleteProduct(req.params.id);
    res.status(200).json({ message: 'Product deleted', data: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listProducts,
  getProduct,
  addProduct,
  editProduct,
  removeProduct,
};