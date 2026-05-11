import React from 'react'
import {Row , Col , Form , Input} from 'antd'
import bikeImage from '../images/bike.png';
import {useNavigate} from 'react-router-dom';
import {useDispatch} from 'react-redux'
import { userRegister } from '../redux/actions/userActions';


function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate(); // Hook for navigation

    function onFinish(values) {
        dispatch(userRegister(values));
        console.log(values);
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
                        <h1>Register</h1>
                        <Form.Item name='username' label='Username' rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                        <Form.Item name='email' label='Email' rules={[{ required: true }]}>
                            <Input type='email' />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            label="Password"
                            rules={[
                                { required: true, message: "Please input your password!" },
                                {
                                    pattern: /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/,
                                    message: "Password must be at least 8 characters, with one uppercase letter and one special character.",
                                },
                            ]}
                        >
                            <Input type='password' />
                        </Form.Item>

                        <Form.Item
                            name="confirmPassword"
                            label="Confirm Password"
                            dependencies={["password"]}
                            rules={[
                                { required: true, message: "Please confirm your password!" },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue("password") === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(
                                            new Error("Passwords do not match!")
                                        );
                                    },
                                }),
                            ]}
                        >
                            <Input type='password' />
                        </Form.Item>

                        <button className='btn1 mt-2 mb-9'>Register</button>
                        <br />
                        <div style={{ marginTop: '10px' }}>
                            <button className='btn1 mt-2' onClick={() => navigate('/login')}>Click Here to Login</button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}

export default Register;