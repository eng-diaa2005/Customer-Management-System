const express = require('express');
const router = express.Router();

const customerController = require('../../controllers/customerController');


router.get('/user/add', (req, res) => {
    res.render('user/add');});

router.post('/user/add', customerController.addCustomer);

module.exports = router;