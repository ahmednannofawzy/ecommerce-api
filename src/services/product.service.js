const products = require('../data/products.data');

function getAllProducts() {
  return products;
}

function getProductById(id) {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }
  return products.find((product) => product.id === numericId) || null;
}

function createProduct({ name, price, stock = 0 }) {
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const numericPrice = Number(price);
  const numericStock = Number(stock);

  if (!trimmedName) {
    const error = new Error('Product name is required');
    error.statusCode = 400;
    throw error;
  }

  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    const error = new Error('Valid non-negative price is required');
    error.statusCode = 400;
    throw error;
  }

  if (!Number.isInteger(numericStock) || numericStock < 0) {
    const error = new Error('Valid non-negative integer stock is required');
    error.statusCode = 400;
    throw error;
  }

  const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

  const newProduct = {
    id: nextId,
    name: trimmedName,
    price: Number(numericPrice.toFixed(2)),
    stock: numericStock,
  };

  products.push(newProduct);
  return newProduct;
}

function updateProduct(id, updates) {
  const product = getProductById(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  if (updates.name !== undefined) {
    const trimmedName = typeof updates.name === 'string' ? updates.name.trim() : '';
    if (!trimmedName) {
      const error = new Error('Product name cannot be empty');
      error.statusCode = 400;
      throw error;
    }
    product.name = trimmedName;
  }

  if (updates.price !== undefined) {
    const numericPrice = Number(updates.price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      const error = new Error('Valid non-negative price is required');
      error.statusCode = 400;
      throw error;
    }
    product.price = Number(numericPrice.toFixed(2));
  }

  if (updates.stock !== undefined) {
    const numericStock = Number(updates.stock);
    if (!Number.isInteger(numericStock) || numericStock < 0) {
      const error = new Error('Valid non-negative integer stock is required');
      error.statusCode = 400;
      throw error;
    }
    product.stock = numericStock;
  }

  return product;
}

function deleteProduct(id) {
  const numericId = Number(id);
  const index = products.findIndex((product) => product.id === numericId);
  if (index === -1) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  const [deleted] = products.splice(index, 1);
  return deleted;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};