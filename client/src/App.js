import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import React from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookingBike from './pages/BookingBike';
import './App.css';
import 'antd/dist/reset.css';
import UserBookings from './pages/UserBookings';
import AddBike from './pages/AddBike';
import AdminHome from './pages/AdminHome';
import EditBike from './pages/EditBike';
import Profile from './pages/Profile';
import AdminChat from './pages/AdminChat';
import SupportPageWithChat from './pages/SupportPageWithChat';
import IssueDetails from './pages/IssueDetails';
import UserIssues from './pages/UserIssues.js';
import Returns from './pages/Returns.js';

function App() {
  return (
    <div>
    <div className="App">
      <Router>
        <Routes>
          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/booking/:bikeid" element={<ProtectedRoute><BookingBike /></ProtectedRoute>} />
          <Route path="/userbookings" element={<ProtectedRoute><UserBookings /></ProtectedRoute>} />
          <Route path="/addbike" element={<ProtectedRoute><AddBike /></ProtectedRoute>} />
          <Route path="/editbike/:bikeid" element={<ProtectedRoute><EditBike /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/adminchat" element={<AdminChat />} />
          <Route path="/supportpage" element={<SupportPageWithChat />} />
          <Route path="/userissues" element={<IssueDetails />} />
          <Route path="/myissues" element={<UserIssues />} />
          <Route path="/returns" element={<Returns/>} />

        </Routes>
      </Router>
    </div>
    </div>
  );
}

export default App;

// ProtectedRoute Component
export function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    return children; // Render the protected component
  } else {
    return <Navigate to="/login" />; // Redirect to login if not authenticated
  }
}

// RoleProtectedRoute Component
function RoleProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem('user'));
  console.log('User:', user); // Debug user object
  console.log('Required Role:', role); // Debug required role

  if (user && user.role === role) {
      return children;
  } else {
      return <Navigate to="/login" />; // Redirect to login if not authenticated or role mismatch
  }
}


