import React from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { Col, Form, Input, Row } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addBike } from '../redux/actions/bikesAction';
import Spinner from '../components/Spinner';

function AddBike(){

    const dispatch=useDispatch()
    const {loading}= useSelector(state=>state.alerts)

    function onFinish(values){

        values.bookedTimeSlots=[]
        dispatch(addBike(values))
        console.log(values)
    }
    return(
        <DefaultLayout>
            {loading && <Spinner/>}
            <Row justify={'center'}>
                <Col lg={12} sm={24}>
                <Form style={{ textAlign: 'center' }} layout='vertical' onFinish={onFinish}>
                    <h3 className='booking'>ADD NEW BIKE</h3>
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
                        ADD BIKE
                    </button>
                </Form>
                </Col>
            </Row>
        </DefaultLayout>
    )
}

export default AddBike;