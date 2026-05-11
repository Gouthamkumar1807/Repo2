import React, { useEffect, useState } from 'react'
import DefaultLayout from '../components/DefaultLayout';
import { Col, Form, Input, Row } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { editBike,getAllBikes } from '../redux/actions/bikesAction';
import Spinner from '../components/Spinner';
import { useParams } from 'react-router-dom';

function EditBike({match}){

    const {bikes} = useSelector(state=>state.bikes)
    const dispatch=useDispatch()
    const {loading}= useSelector(state=>state.alerts)
    const [bike, setBike]=useState([])
    const [totalBikes, setTotalBikes]=useState([])
    const { bikeid } = useParams();

    useEffect(()=>{
        //dispatch(getAllBikes())
        if (bikes.length == 0) {
            dispatch(getAllBikes());
          } else {
            setTotalBikes(bikes);
            setBike(bikes.find((o) => o._id == bikeid));
            console.log(bike);
          }
    },[bikes])

    function onFinish(values){

        values._id=bike._id
        dispatch(editBike(values))
        console.log(values)
    }
    return(
        <DefaultLayout>
            {loading && <Spinner/>}
            <Row justify={'center'}>
                <Col lg={12} sm={24}>
                {totalBikes.length > 0 && (
                <Form initialValues={bike} style={{ textAlign: 'center' }} layout='vertical' onFinish={onFinish}>
                    <h3 className='booking'>EDIT BIKE INFO</h3>
                    <Form.Item name='name' label= 'Bike Name' rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>
                    <Form.Item name='image' label= 'Image Url' rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>
                    <Form.Item name='rentPerHour' label= 'Rent Per Hour' rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>
                    <Form.Item name='battery' label= 'Battery Percentage' rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>

                    <button className='btn1'>
                        EDIT BIKE
                    </button>
                </Form>
                )}
                </Col>
            </Row>
        </DefaultLayout>
    )
}

export default EditBike;