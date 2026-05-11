import React from 'react';
import { Menu, Dropdown, Button, Row, Col } from 'antd';
import axios from 'axios';
import { Link } from 'react-router-dom';

function DefaultLayout(props) {
    const user = JSON.parse(localStorage.getItem('user'));
    
    
    const handleLogout = async () => {
            localStorage.removeItem('user');
            window.location.href = '/login';
    };
    
        
    
    

    if (!user) {
        // Redirect to login if user is not authenticated
        window.location.href = '/login';
        return null;
    }

    const menu = (
        <Menu>
            {user.role === 'user' && (
            <Menu.Item>
                <a href="/">Home</a>
            </Menu.Item>
            )}
            {user.role === 'admin' && (
                <Menu.Item>
                    <a href="/admin">Home</a>
                </Menu.Item>
            )}
            {user.role === 'user' && (
            <Menu.Item>
                <a href="/userbookings">Bookings</a>
            </Menu.Item>
             )}
            <Menu.Item>
                <a href="/profile">Profile</a>
            </Menu.Item>
            {user.role === 'user' && (
            <Menu.Item>
                <a href="/supportpage">Help Desk</a>
            </Menu.Item>
            )}
            {user.role !== 'user' && (
                <Menu.Item>
                    <a href="/adminchat">Chat With User</a>
                </Menu.Item>
            )}
            {user.role !== 'user' && (
                <Menu.Item>
                    <a href="/userissues">User Issues</a>
                </Menu.Item>
            )}
            <Menu.Item>
            <a onClick={handleLogout} className="menu-logout">Logout</a>
        </Menu.Item>
        </Menu>
    );

    return (
        <div>
            <div className="header bs1">
                <Row gutter={16} justify="center">
                    <Col lg={20} sm={24} xs={24}>
                        <div>
                            <h1 className='title'>
                                <b><Link to="/" style={{ color: "olive" }}>Campus Scoot</Link></b>
                            </h1>
                            <Dropdown overlay={menu} placement="bottom">
                                <Button>{user.username}</Button>
                            </Dropdown>
                        </div>
                    </Col>
                </Row>
            </div>
            <div className="content">
                {props.children}
            </div>
        </div>
    );
}

export default DefaultLayout;
