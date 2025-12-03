const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const token = req.get('X-Gitlab-Token');
  if (token !== process.env.GITLAB_WEBHOOK_TOKEN) {
    console.error('Invalid webhook token received.');
    return res.status(403).send('Forbidden: invalid token');
  }

  const webhookData = req.body;
  console.log('Received GitLab webhook:', webhookData);

  const io = req.app.get('io');
  if (io) {
    io.sockets.emit('issue-event', webhookData);
    console.log('Emitted "issue-event" to connected clients.');
  } else {
    console.error('Socket.io instance not found in app.');
  }

  res.status(200).send('Webhook received');
});

module.exports = router;
