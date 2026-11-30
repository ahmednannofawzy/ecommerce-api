const orderService = require('../services/order.service');

function listOrders(req, res, next) {
  try {
    const data = orderService.getAllOrders();
    res.status(200).json({ count: data.length, data });
  } catch (err) {
    next(err);
  }
}

function getOrder(req, res, next) {
  try {
    const order = orderService.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json({ data: order });
  } catch (err) {
    next(err);
  }
}

function addOrder(req, res, next) {
  try {
    const created = orderService.createOrder(req.body);
    res.status(201).json({ message: 'Order created', data: created });
  } catch (err) {
    next(err);
  }
}

function cancelOrderHandler(req, res, next) {
  try {
    const cancelled = orderService.cancelOrder(req.params.id);
    res.status(200).json({ message: 'Order cancelled and stock restored', data: cancelled });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listOrders,
  getOrder,
  addOrder,
  cancelOrderHandler,
};