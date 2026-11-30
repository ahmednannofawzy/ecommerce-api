const express = require('express');
const productController = require('../controllers/product.controller');

const router = express.Router();

router.get('/', productController.listProducts);
router.get('/:id', productController.getProduct);
router.post('/', productController.addProduct);
router.patch('/:id', productController.editProduct);
router.delete('/:id', productController.removeProduct);

module.exports = router;