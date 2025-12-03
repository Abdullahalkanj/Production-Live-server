// routes/issues.js
const express = require('express');
const router = express.Router();
const { getIssues } = require('../services/gitlabService');

// GET /issues - fetch issues from GitLab and render them
router.get('/', async (req, res) => {
  try {
    const issues = await getIssues();
    // Render the 'issues.ejs' template, passing the issues
    res.render('issues', { issues });
  } catch (error) {
    console.error('Error in /issues route:', error.message);
    res.status(500).send('Failed to fetch issues');
  }
});

module.exports = router;
