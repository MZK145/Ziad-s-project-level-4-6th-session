const express = require('express');
const router = express.Router();

const artifacts = require('../data/artifacts.json');

// Get all artifacts + optional filter
router.get('/', (req, res) => {
  const { era } = req.query;
  let results = artifacts;

  if (era) {
    results = artifacts.filter(a => a.era.toLowerCase() === era.toLowerCase());
  }

  res.json(results);
});

// Get artifact by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const artifact = artifacts.find(a => a.id === id);

  if (!artifact) {
    return res.status(404).json({ error: 'Artifact not found' });
  }

  res.json(artifact);
});

module.exports = router;
