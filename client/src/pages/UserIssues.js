import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DefaultLayout from '../components/DefaultLayout';
import Spinner from '../components/Spinner';
import { useSelector } from 'react-redux';
import { message } from 'antd';

const UserIssues = () => {
  const [issues, setIssues] = useState([]);
  const { loading } = useSelector((state) => state.alerts);
  const user = JSON.parse(localStorage.getItem('user'));
  const BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/issues/userIssues/${user._id}`)
      .then((response) => setIssues(response.data))
      .catch((error) => console.error(error));
  }, [user._id]);

  const filteredIssues = issues.filter((issue) => issue.visibleToSupervisor);


  const handleDeleteIssue = (issueId) => {
    axios
        .delete(`${BASE_URL}/api/issues/delete/${issueId}/user`)
        .then(() => {
            setIssues((prevIssues) =>
                prevIssues.filter((issue) => issue._id !== issueId)
            );
        })
        .catch((error) => {
            console.error('Error hiding issue:', error);
            message.error('Failed to hide issue.');
        });
};


return (
  <DefaultLayout>
    {loading && <Spinner />}
    <div style={{ padding: '20px' }}>
      <h1>Your Issues</h1>
      {issues.length === 0 ? (
        <p><strong>You don't have any issues raised right now.</strong></p>
      ) : (
        issues.map((issue) => (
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
              <b>Status:</b> {issue.resolved ? 'Resolved' : 'Unresolved'}
            </p>
            {issue.resolved && (
              <button className="btn1" onClick={() => handleDeleteIssue(issue._id)}>
                Delete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  </DefaultLayout>
);
};

export default UserIssues;
