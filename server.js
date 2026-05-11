const express = require('express');
const http = require('http'); // Import the HTTP module
const cors = require('cors');
const initializeSocket = require('./socket'); // Import your Socket.IO logic
const dbconnection = require('./db');
const usersRoute = require('./routes/usersRoute');
const chatRoutes = require('./routes/chatRoutes');
const issueRoutes = require('./routes/issueRoutes'); 
const returnRoutes = require('./routes/returnsRoute')

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/bikes/', require('./routes/bikesRoute'));
app.use('/api/users/', usersRoute);
app.use('/api/bookings/', require('./routes/bookingsRoute'));
app.use('/api', chatRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/returns', returnRoutes);

// Root endpoint
app.get('/', (req, res) => res.send('Hello World!'));

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
initializeSocket(server); // Attach Socket.IO to the server

// Start the server
server.listen(PORT, () => console.log(`Node JS Server Started on Port ${PORT}`));
