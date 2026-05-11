const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    sender: { type: String, required: true }, // "user" or "admin"
    message: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' }, // Reference the user model
    username: { type: String, required: false }, // Add username for better admin identification
    timestamp: { type: Date, default: Date.now }, // Time the message was sent
    sessionId: { type: String, required: true }, // Unique session identifier
  });  

const Chat = mongoose.model('Chat', chatSchema);

module.exports = Chat;
