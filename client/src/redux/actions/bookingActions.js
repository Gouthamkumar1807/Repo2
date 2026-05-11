import axios from 'axios';
import { message } from 'antd';

export const bookbike = (reqObj) => async (dispatch) => {
    try {
        dispatch({ type: 'SET_LOADING', payload: true }); // Set loading to true
        await axios.post('http://localhost:5000/api/bookings/bookbike', reqObj); // Replace with your API endpoint
        message.success("Bike Booked Successfully")
        setTimeout(() => {
            window.location.href='/userbookings'
        }, 500);
        
    } catch (error) {
        console.error(error); // Log errors
        message.error("Try Again Bro..!")
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false }); // Set loading to false   
    }
};


export const getAllBookings = () => async (dispatch) => {
    try {
        dispatch({ type: 'SET_LOADING', payload: true }); // Set loading to true
        const response = await axios.get('http://localhost:5000/api/bookings/getallbookings'); // Replace with your API endpoint
        dispatch({ type: 'GET_ALL_BOOKINGS', payload: response.data }); // Dispatch bikes data
    } catch (error) {
        console.error(error); // Log errors
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false }); // Set loading to false
    }
};