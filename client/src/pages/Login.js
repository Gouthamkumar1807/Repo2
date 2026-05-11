import React from 'react';
import { Row, Col, Form, Input } from 'antd';
import bikeImage from '../images/bike.png';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { userLogin } from '../redux/actions/userActions';

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    function onFinish(values) {
        console.log('Login Form Values:', values); // Debug form values
        dispatch(userLogin(values)); // Dispatch the login action
    }

    return (
        <div className='login'>
            <Row gutter={16} className='d-flex align-items-center'>

                <Col lg={16} style={{ position: 'relative' }}>
                    <img
                        className='w-100'
                        data-aos='slide-right'
                        data-aos-duration='1500'
                        src={bikeImage}
                    />
                    <h1 className='login-logo'>Campus Scoot</h1>
                </Col>
                <Col lg={8} className='text-left p-10'>
                    <Form layout='vertical' className='login-form p-5' onFinish={onFinish}>
                        <h1>Login</h1>
                        <Form.Item name='username' label='Username' rules={[{ required: true }]}>
                            <Input autoComplete="username" />
                        </Form.Item>
                        <Form.Item name='password' label='Password' rules={[{ required: true }]}>
                            <Input type='password' autoComplete="current-password" />
                        </Form.Item>

                        <button className='btn1 mt-2 mb-9'>Login</button>
                        <br />
                        <div style={{ marginTop: '10px' }}>
                            <button className='btn1 mt-2' onClick={() => navigate('/Register')}>
                                Click Here to Register
                            </button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}

export default Login;
