const express = require('express');
const router = express.Router();

const customerController = require('../../controllers/customerController');


router.post('/search', customerController.searchCustomers);

module.exports = router;