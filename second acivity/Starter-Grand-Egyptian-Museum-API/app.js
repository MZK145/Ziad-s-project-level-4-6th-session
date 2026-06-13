const express = require('express');
const app = express();
const PORT = 3000;

// Import route files
const artifactsRoutes = require('./routes/artifacts');
const giftshopRoutes = require('./routes/giftshop');

// Middleware
app.use(express.json());

// Register routes
app.use('/artifacts', artifactsRoutes);
app.use('/giftshop', giftshopRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Grand Egyptian Museum '
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
