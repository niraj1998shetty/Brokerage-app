const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { auth } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Get routes
router.get('/', customerController.getAllCustomers);
router.get('/statistics/summary', customerController.getCustomerStats);
router.get('/vendor/:vendorId', customerController.getCustomersByVendor);
router.get('/:id', customerController.getCustomerById);

// Create, Update, Delete routes
router.post('/', customerController.createCustomer);
router.put('/:id', customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;
