const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./database/connection');

// Config
require('dotenv').config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/chat', require('./api/chatRoutes'));
app.use('/api/bookings', require('./api/bookingRoutes'));
app.use('/api/admin', require('./api/adminRoutes'));

// Health
app.get('/', (req, res) => res.send('AI Car Rental Agent API Running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
