const express = require('express');
const orderController = require('../controllers/order.controller');

const router = express.Router();

router.get('/', orderController.listOrders);
router.get('/:id', orderController.getOrder);
router.post('/', orderController.addOrder);
router.patch('/:id/cancel', orderController.cancelOrderHandler);

module.exports = router;