import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, message } from 'antd';
import { Navigate } from 'react-router-dom';

function Returns() {
  const [pendingRequests, setPendingRequests] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  const fetchPendingRequests = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/returns/pending');
      setPendingRequests(response.data);
    } catch (error) {
      console.error('Error fetching pending requests:', error);
    }
  };

  const handleApprove = async (bookingId) => {
    try {
        const response = await axios.post('http://localhost:5000/api/returns/approve', { bookingId });
        setPendingRequests(prev => prev.filter(request => request._id !== bookingId));
        message.success('Return request approved successfully.');
    } catch (error) {
        console.error('Error approving return request:', error);
        message.error('Failed to approve return request.');
    }
};


  if (user.role === 'user') {
    message.error("Access Denied.");
    return <Navigate to="/" />;
}
  const columns = [
    {
      title: 'Bike Name',
      dataIndex: ['bike', 'name'],
      key: 'bike',
    },
    {
      title: 'User Name',
      dataIndex: ['user', 'name'],
      key: 'user',
    },
    {
      title: 'Image',
      dataIndex: ['returnRequest', 'imageUrl'],
      key: 'image',
      render: (imageUrl) => <img src={imageUrl} alt="Bike Return" width="100" />,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Button type="primary" onClick={() => handleApprove(record._id)}>
          Approve
        </Button>
      ),
    },
  ];

  return (
    <div>
      <h1>Admin: Return Requests</h1>
      <Table dataSource={pendingRequests} columns={columns} rowKey="_id" />
    </div>
  );
}

export default Returns;