import React, { useState } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { Form, Input, Button, message } from 'antd';
import axios from 'axios';

function Profile() {
    const user = JSON.parse(localStorage.getItem('user'));
    const [form] = Form.useForm();
    const [isEditing, setIsEditing] = useState(false);

    const handlePasswordUpdate = async (currentPassword, newPassword) => {
        try {
            const response = await axios.post('http://localhost:5000/api/users/updatepassword', {
                userId: user._id,
                currentPassword,
                newPassword
            });
            message.success(response.data.message);
        } catch (error) {
            message.error(error.response?.data?.message || 'Error updating password');
        }
    };

    return (
        <DefaultLayout>
            <div className="profile-container">
                <h3>Profile</h3>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong>{user.role}</p>


                <Button className='btn1' onClick={() => setIsEditing(!isEditing)}>
                    {isEditing ? 'Cancel' : 'Change Password'}
                </Button>

                {isEditing && (
                    <Form
                    form={form}
                    layout="vertical"
                    onFinish={(values) => handlePasswordUpdate(values.currentPassword, values.newPassword)}
                    style={{ marginTop: 20, maxWidth: 400 }}
                >
                    <Form.Item
                        name="currentPassword"
                        label="Current Password"
                        rules={[{ required: true, message: 'Please input your current password!' }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        name="newPassword"
                        label="New Password"
                        rules={[
                            { required: true, message: 'Please input your new password!' },
                            { min: 8, message: 'Password must be at least 8 characters.' },
                            { pattern: /^(?=.*[A-Z])(?=.*[!@#$%^&*])/, message: 'Password must include one uppercase letter and one special character.' },
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Button className='btn1' htmlType="submit">Update Password</Button>
                </Form>
                
                )}
            </div>
        </DefaultLayout>
    );
}

export default Profile;
