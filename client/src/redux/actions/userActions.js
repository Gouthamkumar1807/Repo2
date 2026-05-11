import axios from 'axios';
import { message } from 'antd';

export const userLogin = (values) => async (dispatch) => {
    try {
        const response = await axios.post('http://localhost:5000/api/users/login', values);
        const user = response.data;

        // Save user and sessionId to localStorage
        const sessionId = Date.now().toString(); // Example sessionId (timestamp)
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('sessionId', sessionId);
        if (user.role === 'admin') {
            window.location.href = '/admin';
        } else {
            window.location.href = '/';
        }
    } catch (error) {
        message.error(error.response?.data?.message || "Login failed!");
    }
};




export const userRegister=(reqObj)=>async dispatch=>{
    try {
        dispatch({ type: 'SET_LOADING', payload: true }); // Set loading to true
        const response = await axios.post('http://localhost:5000/api/users/register',reqObj);
        message.success("Registration Successfull")
        setTimeout(() => {
            window.location.href='/login' 
        }, 500);
        
        
    } catch (error) {
        message.error(error.response?.data?.message || "Registration failed!");
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false }); // Set loading to false
    }
}