const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const employeeRoutes = require('./routes/employeeRoutes');
const customerRoutes = require('./routes/customerRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(express.json()); // For parsing JSON data
app.use(cors());         // Enable CORS

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/anh_crm', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Could not connect to MongoDB', err));

// Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/services', serviceRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to ANH CRM API');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

