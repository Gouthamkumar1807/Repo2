import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import axios from 'axios';
import socket from '../socket'; // Reuse the client-side socket instance
import DefaultLayout from '../components/DefaultLayout';
import Spinner from '../components/Spinner';
import { useSelector } from 'react-redux';

const SupportPageWithChat = () => {
  const [sessionId, setSessionId] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [issue, setIssue] = useState({ title: '', description: '', email: '', contactNo: '' });
  const user = JSON.parse(localStorage.getItem('user'));
  const BASE_URL = 'http://localhost:5000';
  const { loading } = useSelector((state) => state.alerts);

  const navigate = useNavigate(); // Initialize useNavigate for redirection

  useEffect(() => {
    if (sessionId) {
      axios
        .get(`${BASE_URL}/api/getChats/${sessionId}?userId=${user._id}`)
        .then((response) => setMessages(response.data.data))
        .catch((error) => console.error(error));
    }
  }, [sessionId, user._id]);

  useEffect(() => {
    if (sessionId) {
      socket.emit('joinSession', sessionId);
    }

    socket.on('receiveMessage', (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => socket.off('receiveMessage');
  }, [sessionId]);

  const handleChatClick = async () => {
    if (!sessionId) {
      const response = await axios.post(`${BASE_URL}/api/startSession`, {
        userId: user._id,
        username: user.name,
      });
      setSessionId(response.data.sessionId);
    }
    setShowChat(true);
  };

  const handleSendMessage = () => {
    if (!user || newMessage.trim() === '') return;
    axios
      .post(`${BASE_URL}/api/saveChat`, {
        sender: 'user',
        message: newMessage,
        sessionId,
        userId: user._id,
        username: user.name,
      })
      .then((response) => {
        setMessages((prevMessages) => [...prevMessages, response.data.data]);
        setNewMessage('');
      })
      .catch((error) => console.error(error));
  };

  const handleEndSession = () => {
    axios
      .delete(`${BASE_URL}/api/deleteSession/${sessionId}`)
      .then(() => {
        setMessages([]);
        setSessionId(null);
        setShowChat(false);
      })
      .catch((error) => console.error('Error ending session:', error));
  };

  const handleIssueSubmit = () => {
    axios
      .post(`${BASE_URL}/api/issues/create`, { ...issue, userId: user._id })
      .then(() => {
        setShowIssueForm(false);
        alert('Issue created successfully!');
      })
      .catch((error) => console.error(error));
  };

  return (
    <DefaultLayout>
      {loading && <Spinner />}
      <div style={styles.container}>
        <h1 style={styles.heading}>Need Help ?</h1>
        <div style={styles.content}>
          <p style={styles.text}>
            <b>Please Contact:</b>
          </p>
          <p>Police: <a href="tel:100">100</a></p>
          <p>Fire: <a href="tel:101">101</a></p>
          <p>Medical Services: <a href="tel:102">102</a></p>
          <p>Customer Service: <a href="tel:+1234567890">+1234567890</a></p>
          <br />
          <p textAlign="center">OR</p>
          <br />
          <button
            className="btn1"
            onClick={() => setShowIssueForm(true)}
            style={{ marginTop: '10px', backgroundColor: 'transparent' }}
          >
            Create an Issue
          </button>
          <button className="btn1" onClick={() => navigate('/myissues')} style={{ marginTop: '10px', backgroundColor: 'transparent' , marginLeft:'40px'}}
            >
            Already Raised an Issue?
          </button>

          {showIssueForm && (
            <div style={styles.issueForm}>
              <h3>Create an Issue</h3>
              <input
                type="text"
                placeholder="Issue Title"
                value={issue.title}
                onChange={(e) => setIssue({ ...issue, title: e.target.value })}
              />
              <br />
              <textarea
                placeholder="Issue Description"
                value={issue.description}
                onChange={(e) => setIssue({ ...issue, description: e.target.value })}
              />
              <br />
              <input
                type="email"
                placeholder="Your Email"
                value={issue.email}
                onChange={(e) => setIssue({ ...issue, email: e.target.value })}
              />
              <br />
              <input
                type="tel"
                placeholder="Your Contact No."
                value={issue.contactNo}
                onChange={(e) => setIssue({ ...issue, contactNo: e.target.value })}
              />
              <br />
              <div style={styles.issueButtons}>
                <button
                  className="btn1"
                  onClick={() => setShowIssueForm(false)}
                  style={{ marginBottom: '10px' }}
                >
                  Cancel
                </button>
                <button
                  className="btn1"
                  onClick={handleIssueSubmit}
                  style={{ marginBottom: '10px' }}
                >
                  Submit
                </button>
              </div>
            </div>
          )}

          <br />
          <p textAlign="center">Still Need Help? </p>

          {!showChat ? (
            <button
              className="btn1"
              onClick={handleChatClick}
              style={{ marginBottom: '10px' }}
            >
              Live Chat
            </button>
          ) : (
            <div>
              <div
                style={{
                  overflowY: 'scroll',
                  maxHeight: '400px',
                  marginBottom: '10px',
                }}
              >
                {messages.map((msg, index) => (
                  <p key={index}>
                    <strong>
                      {msg.sender === 'admin' ? 'Admin' : 'You'}:
                    </strong>{' '}
                    {msg.message}
                  </p>
                ))}
              </div>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                style={{
                  width: '80%',
                  padding: '10px',
                  marginBottom: '10px',
                  marginRight: '10px',
                }}
              />
              <button onClick={handleSendMessage} className="btn1">
                Send
              </button>
              <button onClick={handleEndSession} className="btn1">
                End Session
              </button>
              <br />
            </div>
          )}
        </div>
      </div>
    </DefaultLayout>
  );
};

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    padding: '20px',
    maxWidth: '500px',
    margin: 'auto',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: 'transparent',
  },
  issueForm: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    margin: '20px 0',
  },
  issueButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '10px',
  },
};

export default SupportPageWithChat;
