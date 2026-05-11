import { message } from 'antd';
import axios from 'axios';

export const getAllBikes = () => async (dispatch) => {
    try {
        dispatch({ type: 'SET_LOADING', payload: true }); // Set loading to true
        const response = await axios.get('http://localhost:5000/api/bikes/getallbikes'); // Replace with your API endpoint
        dispatch({ type: 'GET_ALL_BIKES', payload: response.data }); // Dispatch bikes data
    } catch (error) {
        console.error(error); // Log errors
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false }); // Set loading to false
    }
};


export const addBike=(reqObj)=>async dispatch=>{
    try {
        dispatch({ type: 'SET_LOADING', payload: true }); // Set loading to true
        await axios.post('http://localhost:5000/api/bikes/addbike', reqObj); // Replace with your API endpoint
        dispatch({type: 'LOADING' , payload:false})
        setTimeout(() => { 
            message.success("New bike Addedd Successfully")
        }, 500);
    } catch (error) {
        console.error(error); // Log errors
    } finally {
        dispatch({ type: 'SET_LOADING', payload: false }); // Set loading to false
    }
};

export const editBike=(reqObj)=>async dispatch=>{

    dispatch({type: 'LOADING' , payload:true})

    try {
         await axios.post('http://localhost:5000/api/bikes/editbike' , reqObj)
       
         dispatch({type: 'LOADING' , payload:false})
         message.success('Bike details updated successfully')
         setTimeout(() => {
            window.location.href='/admin'
         }, 500);
    } catch (error) {
        console.log(error)
        dispatch({type: 'LOADING' , payload:false})
    }
      

}

export const deleteBike=(reqObj)=>async dispatch=>{

    dispatch({type: 'LOADING' , payload:true})

    try {
         await axios.post('http://localhost:5000/api/bikes/deletebike' , reqObj)
       
         dispatch({type: 'LOADING' , payload:false})
         message.success('Bike deleted successfully')
         setTimeout(() => {
            window.location.reload()
         }, 500);
    } catch (error) {
        console.log(error)
        dispatch({type: 'LOADING' , payload:false})
    }
      

}