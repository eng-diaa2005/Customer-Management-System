const express = require('express');
const router = express.Router();

const customerController = require('../../controllers/customerController');


router.post('/delete/:id', customerController.deleteCustomer);

module.exports = router;