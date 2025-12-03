require('dotenv').config();
const app = require('./app');
const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer(app);

// Initialize Socket.IO with CORS enabled
const io = require('socket.io')(server, {
  cors: { origin: "*" }
});

// Save the Socket.IO instance on the app for access in routes
app.set('io', io);

io.on('connection', (socket) => {
  console.log('A client connected:', socket.id);
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
