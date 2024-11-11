const mongoose = require('mongoose');

// Define the schema for a service
const serviceSchema = new mongoose.Schema({
    serviceId: {
        type: String,
        required: true,
        unique: true,  // Ensures each service has a unique identifier
    },
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    // Add additional fields here as needed
});

// Create the Service model
const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;
