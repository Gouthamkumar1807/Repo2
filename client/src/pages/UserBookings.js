import React, { useState, useEffect } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBookings } from '../redux/actions/bookingActions';
import { Col, Row, Modal, Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axios from 'axios';
import moment from 'moment';
import Spinner from '../components/Spinner';

function UserBookings() {
    const dispatch = useDispatch();
    const { bookings } = useSelector(state => state.bookingsReducer);
    const user = JSON.parse(localStorage.getItem('user'));
    const { loading } = useSelector(state => state.alerts);

    const [returnModalVisible, setReturnModalVisible] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [image, setImage] = useState(null);
    const [returnedBookings, setReturnedBookings] = useState([]);

    useEffect(() => {
        dispatch(getAllBookings());
    }, [dispatch]);

    const userBookings = bookings.filter(o => o.user === user._id);

    const handleReturn = (booking) => {
        setSelectedBooking(booking);
        setReturnModalVisible(true);
    };

    const handleImageUpload = ({ file }) => {
        setImage(file);
    };

    const submitReturnRequest = async () => {
        if (!image) {
            message.error('Please upload an image before submitting.');
            return;
        }
    
        const formData = new FormData();
        formData.append('image', image);
        formData.append('bookingId', selectedBooking._id);
    
        try {
            const response = await axios.post('http://localhost:5000/api/returns/request', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
    
            const updatedBooking = response.data.booking; // Updated booking with returnRequest
            const updatedBookings = bookings.map(booking =>
                booking._id === updatedBooking._id ? updatedBooking : booking
            );
    
            setReturnedBookings(prev => [...prev, selectedBooking._id]);
            setSelectedBooking(updatedBooking); // Update selected booking with returnRequest info
            message.success('Return request submitted successfully.');
            setReturnModalVisible(false);
        } catch (error) {
            console.error('Error submitting return request:', error);
            message.error('Failed to submit return request.');
        }
    };
    

    return (
        <DefaultLayout>
            {loading && <Spinner />}
            <h3 className='booking'>My Bookings</h3>
            <Row justify='center'>
                <Col lg={15} sm={24}>
                    {userBookings.length === 0 ? (
                        <div className="text-center">
                            <h3 className='booking'>You don't have any bookings yet.</h3>
                        </div>
                    ) : (
                        userBookings.map(booking => (
                            <Row className='bs1 m-2 text-start align-left' key={booking._id}>
                                <Col lg={7} sm={24}>
                                    <p><b>{booking.bike.name}</b></p>
                                    <p>Total Hours: <b>{booking.totalHours}</b></p>
                                    <p>Rent Per Hour: <b>{booking.bike.rentPerHour}</b></p>
                                    <p>Total Amount: <b>{booking.totalAmount}</b></p>
                                </Col>
                                <Col lg={10} sm={24}>
                                    <p>Transaction Id: <b>{booking.transactionId}</b></p>
                                    <p>From: <b>{moment(booking.bookedTimeSlots.from).format('MMM DD YYYY HH:mm')}</b></p>
                                    <p>To: <b>{moment(booking.bookedTimeSlots.to).format('MMM DD YYYY HH:mm')}</b></p>
                                    <p>Date of Booking: <b>{moment(booking.createdAt).format('MM DD YYYY')}</b></p>
                                </Col>
                                <Col lg={7} sm={24}>
                                    <img style={{ borderRadius: 100 }} src={booking.bike.image} height="120" className='ubimg' />
                                    {booking.returnRequest && booking.returnRequest.status ? (
    <p style={{ color: booking.returnRequest.status === 'Approved' ? 'green' : 'orange' }}>
        {booking.returnRequest.status === 'Approved'
            ? 'Bike returned successfully. No action needed.'
            : 'Return request pending approval.'}
    </p>
) : (
    <Button type="primary" onClick={() => handleReturn(booking)}>Return Bike</Button>
)}


                                </Col>
                            </Row>
                        ))
                    )}
                </Col>
            </Row>

            <Modal
                title="Return Bike"
                visible={returnModalVisible}
                onCancel={() => setReturnModalVisible(false)}
                onOk={submitReturnRequest}
                okText="Submit"
            >
                <p>Upload an image of the bike for return verification:</p>
                <Upload
                    beforeUpload={() => false} // Prevent auto-upload
                    onChange={handleImageUpload}
                    maxCount={1}
                >
                    <Button icon={<UploadOutlined />}>Click to Upload</Button>
                </Upload>
            </Modal>
        </DefaultLayout>
    );
}

export default UserBookings;