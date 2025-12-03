const express = require('express');
const router = express.Router();
const { getIssues } = require('../../services/gitlabService');

router.get('/', async (req, res) => {
  try {
    const issues = await getIssues();
    res.json(issues);
  } catch (error) {
    console.error("Error in API issues route:", error);
    res.status(500).json({ error: 'Failed to fetch issues' });
  }
});

module.exports = router;
