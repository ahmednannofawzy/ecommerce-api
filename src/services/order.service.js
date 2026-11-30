const orders = require('../data/orders.data');
const productService = require('./product.service');

function getAllOrders() {
  return orders;
}

function getOrderById(id) {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }
  return orders.find((order) => order.id === numericId) || null;
}

function createOrder({ productId, quantity }) {
  const numericProductId = Number(productId);
  const qty = Number(quantity);

  if (!Number.isInteger(numericProductId) || numericProductId <= 0) {
    const error = new Error('Invalid order data: valid productId is required');
    error.statusCode = 400;
    throw error;
  }

  if (!Number.isInteger(qty) || qty <= 0) {
    const error = new Error('Invalid order data: positive integer quantity is required');
    error.statusCode = 400;
    throw error;
  }

  const product = productService.getProductById(numericProductId);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  if (product.stock < qty) {
    const error = new Error(`Insufficient stock: only ${product.stock} item(s) available`);
    error.statusCode = 400;
    throw error;
  }

  // Deduct stock
  product.stock -= qty;

  const nextId = orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1;
  const totalPrice = Number((product.price * qty).toFixed(2));

  const newOrder = {
    id: nextId,
    productId: product.id,
    productName: product.name,
    unitPrice: product.price,
    quantity: qty,
    totalPrice,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  return newOrder;
}

function cancelOrder(id) {
  const order = getOrderById(id);
  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  if (order.status === 'cancelled') {
    const error = new Error('Order is already cancelled');
    error.statusCode = 400;
    throw error;
  }

  const product = productService.getProductById(order.productId);
  if (product) {
    product.stock += order.quantity;
  }

  order.status = 'cancelled';
  order.cancelledAt = new Date().toISOString();

  return order;
}

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  cancelOrder,
};