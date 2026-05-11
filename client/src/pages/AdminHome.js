import React, { useEffect, useState } from 'react'
import DefaultLayout from '../components/DefaultLayout'
import { useSelector, useDispatch } from 'react-redux'
import { deleteBike, getAllBikes } from '../redux/actions/bikesAction'
import {Row, Col, DatePicker} from 'antd';
import Spinner from '../components/Spinner';
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Popconfirm, message } from "antd";
import { Link , Navigate} from 'react-router-dom';

function AdminHome() {
    const user = JSON.parse(localStorage.getItem('user'));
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

    if (user.role !== 'admin') {
      message.error("Access Denied. Admins Only.");
      return <Navigate to="/" />;
  }
    
    return (
        <DefaultLayout>
            <Row justify="center" gutter={16} className="mt-2">
        <Col lg={20} sm={24}>
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mt-1 mr-2">Admin Panel</h3>
            <button className="btn1">
              <a href="/addbike">ADD BIKE</a>
            </button>
          </div>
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
                                        <p>{bike.name}</p>
                                        <p>Rent Per Hour {bike.rentPerHour}</p>
                                    </div>
                                    <div className="mr-4">
                    <Link to={`/editBike/${bike._id}`}>
                      <EditOutlined
                        className="mr-3"
                        style={{ color: "green", cursor: "pointer" }}
                      />
                    </Link>

                    <Popconfirm
                      title="Are you sure to delete this Bike?"
                      onConfirm={()=>{dispatch(deleteBike({bikeid : bike._id}))}}
                      
                      okText="Yes"
                      cancelText="No"
                    >
                      <DeleteOutlined
                        style={{ color: "red", cursor: "pointer" }}
                      />
                    </Popconfirm>
                            </div>
                            </div>
                        </div>
                    </Col>
                    })}
            </Row>
        </DefaultLayout>
    )
}

export default AdminHome