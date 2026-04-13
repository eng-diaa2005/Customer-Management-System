const express = require('express');
const router = express.Router();

const customerController = require('../../controllers/customerController');


router.get('/edit/:id', customerController.getCustomerById);

router.put('/edit/:id', customerController.updateCustomer);



module.exports = router;