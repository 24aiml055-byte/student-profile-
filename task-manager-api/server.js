require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

// Import custom middleware
const logger = require('./middleware/logger');
const validateJson = require('./middleware/validateJson');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const taskRoutes = require('./routes/taskRoutes');

// Initialize the Express application
const app = express();
const PORT = parseInt(process.env.PORT, 10) || 5000;

// 1. Global Logger Middleware (Logs HTTP method, path, and UTC time)
app.use(logger);

// 2. Global Content-Type Validator Middleware (Rejects non-JSON POST/PUT requests)
app.use(validateJson);

// 3. Express JSON Parser Middleware (Parses JSON request bodies)
app.use(express.json());

// 4. Mount task routes
app.use('/tasks', taskRoutes);

// 5. Custom 404 Handler for Undefined Routes
app.use((req, res, next) => {
  res.status(404).json({
    message: "Route Not Found"
  });
});

// 6. Global Error Handling Middleware
app.use(errorHandler);

// Helper function to start server with automatic port-conflict retry
const startServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Open http://localhost:${port}/tasks to view tasks`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is already in use. Retrying on port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', error);
    }
  });
};

// Confirm MongoDB connection before starting the server
if (!process.env.MONGO_URI) {
  console.error('Error: MONGO_URI environment variable is missing.');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully.');
    startServer(PORT);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

