import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { message } from 'antd';
import Spinner from '../components/Spinner';
import DefaultLayout from '../components/DefaultLayout';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const IssueDetails = () => {
  const [issues, setIssues] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const { loading } = useSelector((state) => state.alerts);
  const user = JSON.parse(localStorage.getItem('user'));
  const BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    // Fetch all issues from the backend
    axios
      .get(`${BASE_URL}/api/issues/all`)
      .then((response) => {
        setIssues(response.data);

        // Extract unique users
        const uniqueUsers = Array.from(
          new Map(
            response.data.map((issue) => [
              issue.userId,
              { userId: issue.userId, email: issue.email },
            ])
          ).values()
        );

        setUsers(uniqueUsers);
      })
      .catch((error) => console.error(error));
  }, []);

  if (user.role === 'user') {
    message.error('Access Denied for Users.');
    return <Navigate to="/" />;
  }

  const filteredIssues = issues.filter((issue) => issue.visibleToSupervisor);


  // Mark issue as resolved
  const handleResolve = (issueId) => {
    axios
      .post(`${BASE_URL}/api/issues/resolve`, { issueId })
      .then((response) => {
        setIssues((prevIssues) =>
          prevIssues.map((issue) =>
            issue._id === issueId ? { ...issue, resolved: true } : issue
          )
        );
        message.success('Issue marked as resolved.');
      })
      .catch((error) => {
        console.error('Error resolving issue:', error);
        message.error('Failed to resolve issue.');
      });
  };

  const handleDeleteIssue = (issueId) => {
    axios
        .delete(`${BASE_URL}/api/issues/delete/${issueId}/supervisor`)
        .then(() => {
            // Remove the issue from the list
            setIssues((prevIssues) => {
                const updatedIssues = prevIssues.filter((issue) => issue._id !== issueId);

                // Update users if the issue was the last one for a user
                const remainingUsers = updatedIssues.reduce((acc, curr) => {
                    if (!acc.find((user) => user.userId === curr.userId)) {
                        acc.push({ userId: curr.userId, email: curr.email });
                    }
                    return acc;
                }, []);

                setUsers(remainingUsers); // Update the dropdown users list
                return updatedIssues;
            });
        })
        .catch((error) => console.error('Error hiding issue:', error));
};



  return (
    <DefaultLayout>
      {loading && <Spinner />}
      <div style={{ padding: '20px' }}>
        <h1>User Issues</h1>

        {/* Dropdown to select user */}
        <select
    value={selectedUser}
    onChange={(e) => setSelectedUser(e.target.value)}
    style={{ padding: '10px', marginBottom: '20px', fontSize: '16px' }}
>
    <option value="">Select a User</option>
    {users.map((user) => (
        <option key={user.userId} value={user.userId}>
            {user.email} (ID: {user.userId})
        </option>
    ))}
</select>


        {/* Display issues for the selected user */}
        {selectedUser && (
          <div>
            <h2>User ID: {selectedUser}</h2>
            {filteredIssues.map((issue) => (
              <div
                key={issue._id}
                style={{
                  marginBottom: '15px',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '5px',
                  backgroundColor: issue.resolved ? '#d4edda' : '#f8d7da',
                }}
              >
                <h3>{issue.title}</h3>
                <p>
                  <b>Description:</b> {issue.description}
                </p>
                <p>
                  <b>Submitted By:</b> {issue.email}
                </p>
                <p>
                  <b>Contact:</b> {issue.contactNo}
                </p>
                <p>
                  <b>Status:</b> {issue.resolved ? 'Resolved' : 'Unresolved'}
                </p>
                {!issue.resolved ? (
                  <button
                    className="btn1"
                    onClick={() => handleResolve(issue._id)}
                    style={{ marginRight: '10px' }}
                  >
                    Resolve
                  </button>
                ) : (
                  <button
                    className="btn1"
                    onClick={() => handleDeleteIssue(issue._id)}
                    style={{ marginRight: '10px' }}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </DefaultLayout>
  );
};

export default IssueDetails;
