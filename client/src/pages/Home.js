import React, { useEffect, useState } from 'react'
import DefaultLayout from '../components/DefaultLayout'
import { useSelector, useDispatch } from 'react-redux'
import { getAllBikes } from '../redux/actions/bikesAction'
import {Button, Row, Col, DatePicker} from 'antd';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import moment from 'moment';
const {RangePicker}= DatePicker

function Home() {
    const {bikes} = useSelector(state=>state.bikes)
    const {loading} = useSelector(state=>state.alerts)
    const dispatch = useDispatch()
    const [totalBikes, setTotalBikes]=useState([])

    useEffect(()=>{
        dispatch(getAllBikes())
    },[dispatch])

    useEffect(() =>{
        setTotalBikes(bikes)
    },[bikes])

    function setFilter(values){
        var temp=[]
        var selectedFrom = moment(values[0].format('MM DD YYYY HH:mm'))
        var selectedTo = moment(values[1].format('MM DD YYYY HH:mm'))

        for(var bike of totalBikes){
            if(bike.bookedTimeSlots.length==0){
                temp.push(bike)
            }
            else{
                for(var booking of bike.bookedTimeSlots){
                    if(selectedFrom.isBetween(booking.from, booking.to) ||
                    selectedTo.isBetween(booking.from, booking.to) ||
                    moment(booking.from).isBetween(selectedFrom, selectedTo) ||
                    moment(booking.to).isBetween(selectedFrom, selectedTo)
                )
                {

                }
                else{
                    temp.push(bike)
                }
                }
            }
        }

        setTotalBikes(temp)
    }
    return (
        <DefaultLayout>
            <br/>
            <Row className='mt-5' justify='start'>
                <Col lg={8} sm={24} className='flex justify-content-left' >
                <RangePicker showTime={{format: "HH:mm"}} format= "MMM DD YYYY HH:mm" onChange={setFilter}/>
                </Col>
            </Row>
            {loading == true && <Spinner/>}
            <Row justify='center' gutter={16}>
                    {totalBikes.map(bike=>{
                        return <Col lg={5} sm={24} xs={24}>
                            <div className='bike ps-1 bs1'>
                                <img src={bike.image} className='bikeimg'/>

                                <div className="bike-content d-flex align-items-center justify-content-between">
                                    <div>
                                        <p><b>{bike.name}</b></p>
                                        <p><b>Rent Per Hour {bike.rentPerHour}</b></p>
                                    </div>
                                    <div>
                                        <button className='btn1 mr-2'>
                                        <Link to={`/booking/${bike._id}`}>Book Now</Link>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    })}
            </Row>
        </DefaultLayout>
    )
}

export default Home