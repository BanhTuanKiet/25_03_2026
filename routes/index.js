const express = require('express');
const router = express.Router();

const productCtrl = require('../controllers/productController');
const inventoryCtrl = require('../controllers/inventoryCotroller');

// Product
router.post('/products', productCtrl.createProduct);

// Inventory
router.get('/inventories', inventoryCtrl.getAll);
router.get('/inventories/:id', inventoryCtrl.getById);

router.post('/inventories/add-stock', inventoryCtrl.addStock);
router.post('/inventories/remove-stock', inventoryCtrl.removeStock);
router.post('/inventories/reserve', inventoryCtrl.reserve);
router.post('/inventories/sold', inventoryCtrl.sold);

module.exports = router;