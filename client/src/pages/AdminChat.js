import React, { useState, useEffect } from 'react';
import axios from 'axios';
import socket from '../socket'; // Import Socket.IO client
import { message } from 'antd';
import { Navigate } from 'react-router-dom';
import DefaultLayout from '../components/DefaultLayout';
import { useSelector } from 'react-redux';
import Spinner from '../components/Spinner';

const AdminChat = () => {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState('');
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));
  const BASE_URL = 'http://localhost:5000';
  const { loading } = useSelector((state) => state.alerts);

  // Fetch all sessions
  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/getAllChats`)
      .then((response) => {
        setSessions(response.data.data); // Set session data with usernames
      })
      .catch((error) => console.error(error));
  }, []);

  // Filter messages for the selected session
  useEffect(() => {
    if (selectedSession) {
      const session = sessions.find((s) => s._id === selectedSession);
      setFilteredMessages(session ? session.messages : []);
    }
  }, [selectedSession, sessions]);

  // Admin sends a message
  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !selectedSession) return;
  
    const admin = JSON.parse(localStorage.getItem('user')); // Get admin details from localStorage
  
    axios
      .post(`${BASE_URL}/api/saveAdminReply`, {
        sender: admin.name || 'admin', // Use admin's name or fallback to 'admin'
        message: newMessage,
        sessionId: selectedSession,
      })
      .then((response) => {
        const adminMessage = response.data.data;
        setFilteredMessages((prevMessages) => [...prevMessages, adminMessage]); // Update locally
        setNewMessage('');
  
        // Notify the specific user via Socket.IO
        socket.emit('sendMessage', {
          sessionId: selectedSession,
          sender: admin.name || 'admin', // Send admin's name
          message: adminMessage.message,
        });
      })
      .catch((error) => console.error(error));
  };
  

  const handleEndSession = () => {
    axios
      .delete(`${BASE_URL}/api/deleteSession/${selectedSession}`)
      .then(() => {
        setFilteredMessages([]);
        setSelectedSession(''); // Reset selected session
        setSessions((prev) => prev.filter((s) => s._id !== selectedSession)); // Remove session from dropdown
      })
      .catch((error) => console.error('Error ending session:', error));
  };
  if (user.role === 'user') {
    message.error("Access Denied for Users.");
    return <Navigate to="/" />;
}
  

  return (
    <DefaultLayout>
      {loading && <Spinner />}
    <div>
      <h1>Admin Chat Panel</h1>
      <select
  onChange={(e) => setSelectedSession(e.target.value)}
  value={selectedSession || ''}
>
  <option value="" disabled>
    Select Session
  </option>
  {sessions.map((session) => (
    <option key={session._id} value={session._id}>
      {session.username} ({session._id})
    </option>
  ))}
</select>

    <div style={{ overflowY: 'scroll', maxHeight: '400px' }}>
        {filteredMessages.map((msg, index) => (
            <p key={index}>
                <strong>{msg.sender === 'admin' ? 'You' : msg.username || msg.sender}:</strong> {msg.message}
            </p>
        ))}
    </div>

      {selectedSession && (
        <div>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button className='btn1' onClick={handleSendMessage} style={{marginLeft: '10px'}}>Send</button> <br/>
          <button  className='btn1' onClick={handleEndSession} style={{marginTop: '10px'}}>End Session</button>
        </div>
      )}
    </div>
    </DefaultLayout>
  );
};

export default AdminChat;
