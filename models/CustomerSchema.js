const mongoose = require('mongoose')
const Schema = mongoose.Schema

const customerSchema = new Schema({
    firstName: {type :String ,required: true},
    lastName: {type :String ,required: true},
    email: {type :String ,required: true},
    telephone: {type :String ,required: true},
    age: {type :Number ,required: true},
    country: {type :String ,required: true},
    gender: {type :String ,required: true},
}
, { timestamps: true }
)

const Customer = mongoose.model('Customer', customerSchema)

module.exports = Customer