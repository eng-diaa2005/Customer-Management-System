// config/database.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://engdiaa2005_db_user:U20ExWVYtUeWFNme@cluster0.ynmuikt.mongodb.net/?retryWrites=true&w=majority");
        console.log("✅ Connected to MongoDB Successfully");
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err);
        process.exit(1); 
    }
};

module.exports = connectDB;

