const mongoose = require('mongoose');

// Define the schema for a customer
const customerSchema = new mongoose.Schema({
    customerId: { 
        type: String, 
        required: true, 
        unique: true  // Ensures customerId is unique 
    },
    name: { 
        type: String, 
        required: true 
    },
    contact: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    address: { 
        type: String, 
        required: true 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    // Additional fields can be added here
});

// Create the Customer model
const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;
