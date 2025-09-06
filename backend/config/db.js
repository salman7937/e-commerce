const mongoose = require('mongoose');
const user = require('../models/user.model');
const mongo_db_url = "mongodb+srv://salman7989:salman7989@cluster0.nizhev2.mongodb.net/Ecommrece";

const connectDB = async () => {
    try{
    await mongoose.connect(mongo_db_url, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
    await user.createCollection(); // Ensure indexes are created for unique fields
}catch(error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Exit the process with failure
  }
}


module.exports =  connectDB ;