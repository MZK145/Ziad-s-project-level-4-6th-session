// Import dependencies
import express from "express";
import feedbackRoutes from "./feedback.js"; // only one import

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/feedback", feedbackRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
