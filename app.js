const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.static('public'));

// Register API route for issues
const apiIssuesRouter = require('./routes/api/issues');
app.use('/api/issues', apiIssuesRouter);

// Register webhook route for GitLab events
const webhookRouter = require('./routes/webhook');
app.use('/webhook', webhookRouter);

module.exports = app;
