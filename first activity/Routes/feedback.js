import { Router } from "express";
const router = Router();

// In-memory feedback data
let feedbacks = [
  { id: 1, author: "Zeyad", message: "wonderful work", rating: 7 },
  { id: 2, author: "mohamed", message: "well done", rating: 5  },
  { id: 3, author: "ahmed", message: "good job", rating: 6  },
  { id: 4, author: "Khaled", message: "excellent service", rating: 8  },
 
];

// GET all feedback
router.get("/", (req, res) => {
  res.json(feedbacks);
});

// GET feedback by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const feedback = feedbacks.find(f => f.id === id);
  if (!feedback) return res.status(404).json({ error: "Feedback not found" });
  res.json(feedback);
});

// POST new feedback
router.post("/", (req, res) => {
  const { author, message, rating } = req.body;
  const newFeedback = { id: feedbacks.length + 1, author, message, rating };
  feedbacks.push(newFeedback);
  res.status(201).json({ message: "Feedback created successfully", feedback: newFeedback });
});

// PUT update feedback
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const feedback = feedbacks.find(f => f.id === id);
  if (!feedback) return res.status(404).json({ error: "Feedback not found" });

  const { author, message, rating } = req.body;
  feedback.author = author || feedback.author;
  feedback.message = message || feedback.message;
  feedback.rating = rating || feedback.rating;

  res.json({ message: "Feedback updated successfully", feedback });
});

// DELETE feedback
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = feedbacks.findIndex(f => f.id === id);
  if (index === -1) return res.status(404).json({ error: "Feedback not found" });

  const deleted = feedbacks.splice(index, 1);
  res.json({ message: "Feedback deleted successfully", feedback: deleted[0] });
});

export default router;
