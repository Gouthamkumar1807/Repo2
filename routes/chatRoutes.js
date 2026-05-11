const express = require('express');
const router = express.Router();
const Chat = require('../models/chatModel');
const Issue = require('../models/issueModel');

const { v4: uuidv4 } = require('uuid'); // Import UUID for unique session IDs

router.post('/startSession', async (req, res) => {
  try {
    const { userId, username } = req.body;

    // Create a unique session ID
    const sessionId = uuidv4();

    res.status(200).json({ success: true, sessionId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error starting session', error: err });
  }
});

router.post('/saveChat', async (req, res) => {
    try {
      const { sender, message, userId, sessionId, username } = req.body;
      const newChat = new Chat({ sender, message, userId, sessionId, username });
      await newChat.save();
      res.status(200).json({ success: true, data: newChat });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error saving chat', error: err });
    }
  });  
  
  

// Get chat messages by session (for users)
router.get('/getChats/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { userId } = req.query; // Get the userId from the query parameters
      const chats = await Chat.find({ sessionId, userId }).sort({ timestamp: 1 }); // Filter by sessionId and userId
      res.status(200).json({ success: true, data: chats });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error retrieving chats', error: err });
    }
  });
  
  
 // Get all chats (grouped by session)
router.get('/getAllChats', async (req, res) => {
    try {
      const chats = await Chat.aggregate([
        {
          $group: {
            _id: '$sessionId',
            username: { $first: '$username' }, // Fetch the username of the session
            messages: { $push: '$$ROOT' },
          },
        },
      ]).sort({ '_id': 1 }); // Sort by session ID
      res.status(200).json({ success: true, data: chats });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error retrieving chats', error: err });
    }
  });
  
  
  
  // Save admin reply
  router.post('/saveAdminReply', async (req, res) => {
    try {
      const { message, sessionId } = req.body;
      const newChat = new Chat({ sender: 'admin', message, sessionId });
      await newChat.save();
      res.status(200).json({ success: true, data: newChat });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error saving reply', error: err });
    }
  });

  // Delete all messages for a specific user
router.delete('/deleteChats/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      await Chat.deleteMany({ userId }); // Delete all messages associated with the user
      res.status(200).json({ success: true, message: 'User messages deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error deleting messages', error: err });
    }
  });
  
  router.delete('/deleteSession/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      await Chat.deleteMany({ sessionId });
      res.status(200).json({ success: true, message: 'Session deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Error deleting session', error: err });
    }
  });

  router.post('/issues/create', async (req, res) => {
    const { title, description, email, contactNo, userId } = req.body;
    const newIssue = new Issue({ title, description, email, contactNo, userId });
    await newIssue.save();
    res.status(201).json({ message: 'Issue created successfully', issue: newIssue });
  });
  router.get('/issues/all', async (req, res) => {
    const issues = await Issue.find();
    res.status(200).json(issues);
  });
    
  
  
module.exports = router;
