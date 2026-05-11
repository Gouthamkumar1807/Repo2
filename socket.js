const initializeSocket = (server) => {
  const { Server } = require('socket.io');
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:3000', // Adjust this as per your frontend URL
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join user to their session
    socket.on('joinSession', (sessionId) => {
      socket.join(sessionId);
      console.log(`User joined session: ${sessionId}`);
    });

    // Broadcast admin message only to the specific session
    socket.on('sendMessage', (data) => {
      const { sessionId, message, sender } = data;
      io.to(sessionId).emit('receiveMessage', { sender, message });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = initializeSocket;
