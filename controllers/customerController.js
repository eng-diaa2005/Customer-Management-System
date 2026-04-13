const Customer = require('../models/CustomerSchema');
const moment = require('moment');


// Get all customers
exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.render('index', { customers, moment });
    } catch (err) {
        console.error(err);
        res.status(500).send("An error occurred while loading data");
    }
};

// Add new customer
exports.addCustomer = async (req, res) => {
    try {
        await Customer.create(req.body);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send("Failed to add customer");
    }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
    try {
        await Customer.deleteOne({ _id: req.params.id });
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send("Failed to delete customer");
    }
};

// Get customer by ID (for edit page)
exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).send("Customer not found");
        }
        res.render('user/edit', { obj: customer, moment });
    } catch (err) {
        console.error(err);
        res.status(500).send("An error occurred while loading customer data");
    }
};

// Update customer
exports.updateCustomer = async (req, res) => {
    try {
        await Customer.updateOne(
            { _id: req.params.id },
            { $set: req.body }
        );
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send("Failed to update customer");
    }
};

// Search customers
exports.searchCustomers = async (req, res) => {
    try {
        const text = req.body.query || req.query.q || "";

        let query = {};

        // Special handling for gender (male/female) to avoid partial matching
        if (text.toLowerCase() === "male" || text.toLowerCase() === "female") {
            query = { gender: text.toLowerCase() };
        } else {
            query = {
                $or: [
                    { firstName: { $regex: text, $options: "i" } },
                    { lastName:  { $regex: text, $options: "i" } },
                    { email:     { $regex: text, $options: "i" } },
                    { telephone: { $regex: text, $options: "i" } },
                    { country:   { $regex: text, $options: "i" } },
                ]
            };
        }

        const data = await Customer.find(query).sort({ createdAt: -1 });

        res.render('user/search', { 
            arr: data, 
            moment 
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("An error occurred while searching customers");
    }
};
 

