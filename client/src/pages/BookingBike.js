import React, { useEffect, useState } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { useSelector, useDispatch } from 'react-redux';
import { getAllBikes } from '../redux/actions/bikesAction';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { Row, Col ,Divider, DatePicker, Button, Modal, Space} from 'antd';
import moment from 'moment';
import { bookbike } from '../redux/actions/bookingActions';
import StripeCheckout from 'react-stripe-checkout';
const {RangePicker}= DatePicker

function BookingBike() {
    const { bikes } = useSelector((state) => state.bikes); // Fetch bikes from Redux state
    const { loading } = useSelector((state) => state.alerts); // Fetch loading state
    const [bike, setBike] = useState(null); // Local state for the selected bike
    const dispatch = useDispatch();
    const { bikeid } = useParams(); // Get bike ID from route params
    const [from, setFrom] = useState();
    const [to, setTo] = useState();
    const [totalHours, setTotalHours] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [batteryStatus, setBatteryStatus] = useState("Charged"); // Battery status
    const [battery, setBattery] = useState(100); // Local battery percentage
    const [userRole, setUserRole] = useState(null); // User role

    useEffect(() => {
        // Dispatch action to fetch all bikes
        dispatch(getAllBikes());

        // Get user role from localStorage or API
        const user = JSON.parse(localStorage.getItem("user"));
        if (user) {
            setUserRole(user.role); // Assume user object contains a 'role' field
        }
    }, [dispatch]);

    useEffect(() => {
        if (bikes.length > 0) {
            const selectedBike = bikes.find((o) => o._id === bikeid); // Use correct key for bike ID
            setBike(selectedBike || null);
            if (selectedBike) setBattery(selectedBike.battery); // Initialize battery percentage
        }
    }, [bikes, bikeid]);

    useEffect(() => {
        if (bike) {
            setTotalAmount(totalHours * bike.rentPerHour);
        }
    }, [totalHours, bike]);

    function selectTimeSlots(values) {
        if (!values || values.length < 2) {
            console.error("Invalid date range selected");
            return;
        }

        const startMoment = values[0];
        const endMoment = values[1];

        if (!startMoment.isValid() || !endMoment.isValid()) {
            console.error("Invalid moment objects created from RangePicker values");
            return;
        }

        setFrom(startMoment);
        setTo(endMoment);

        const hoursDiff = endMoment.diff(startMoment, "hours");
        setTotalHours(hoursDiff);
    }


    function onToken(token) {
        const reqObj = {
            token,
            user: JSON.parse(localStorage.getItem("user"))._id,
            bike: bike._id,
            totalHours,
            totalAmount,
            bookedTimeSlots: {
                from,
                to,
            },
        };
        dispatch(bookbike(reqObj));
    }

    return (
        <DefaultLayout>
            {loading && <Spinner />}
            {!loading && bike ? (
                <>
                    <Row justify="center" className="d-flex align-items-center" style={{ minHeight: "80vh" }}>
                        <Col lg={10} sm={24} xs={24}>
                            <img src={bike.image} alt={bike.name} className="bikeimg2 bs1" />
                        </Col>
                        <Col lg={10} sm={24} xs={24}>
                            <Divider type="horizontal" dashed>
                                Bike Info
                            </Divider>
                            <div>
                                <p>{bike.name}</p>
                                <p>{bike.rentPerHour}$ Rent Per Hour</p>
                                <p>Battery: {battery}% ({batteryStatus})</p>
                            </div>
                            <Divider type="horizontal" dashed>
                                Select Time Slots
                            </Divider>
                            <RangePicker showTime={{ format: "HH:mm" }} format="MMM DD YYYY HH:mm" onChange={selectTimeSlots} />
                            <br />
                            <br />
                            <button className="btn1 mt-3" onClick={() => setShowModal(true)}>
                                See Booked Slots
                            </button>
                            <br />
                            <br />
                            {from && to && (
                                <div>
                                    <p>
                                        Total Hours: <b>{totalHours}</b>
                                    </p>
                                    <p>
                                        Rent per Hour: <b>{bike.rentPerHour}</b>
                                    </p>
                                    <h3>Total Amount: {totalAmount}</h3>
                                    <StripeCheckout
                                        billingAddress
                                        token={onToken}
                                        amount={totalAmount * 100}
                                        stripeKey="pk_test_51QPq9wAgoTYK5WngaXrqQ33WEQoDOZpiFzmkiZwXgzMPuj9X7EOQxDd5jxWnJduMxXNOETbUweTQXUON77Rt5Xis00Cvo452UA"
                                    >
                                        <button className="btn1">Book Now</button>
                                    </StripeCheckout>
                                </div>
                            )}
                        </Col>
                    </Row>
                    {!bikes.name && (
                        <Modal
                            visible={showModal}
                            closable={true}
                            footer={null}
                            onCancel={() => setShowModal(false)}
                            title="Booked Time Slots"
                        >
                            <div className="p-2">
                                <Space direction="vertical" size="middle">
                                    {bike.bookedTimeSlots.map((slot) => {
                                        return (
                                            <button className="btn1 mt-2">
                                                {slot.from} - {slot.to}
                                            </button>
                                        );
                                    })}
                                </Space>
                            </div>
                        </Modal>
                    )}
                </>
            ) : (
                !loading && <h2>Bike not found</h2>
            )}
        </DefaultLayout>
    );
}

export default BookingBike;
