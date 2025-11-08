import React, { useEffect } from 'react'
import Header from '../Components/Header'
import { Col, Row } from 'react-bootstrap'
import MyProjects from '../Components/MyProjects'
import Profile from '../Components/Profile'
import { useState } from 'react'
import './Dashboard.css'

function Dashboard() {

  const [username, setUsername] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("username")) {
      setUsername(sessionStorage.getItem("username"))
    } else {
      setUsername("")
    }
  }, [])

  return (
    <>
      <Header insideDashboard />
      <Row>
        {/* my projects */}
        <Col sm={12} md={8}>
          <h2 className='mt-4 ms-3' style={{ fontFamily: 'inherit' }}>Welcome <span className='letter fw-bolder text-warning' style={{ fontFamily: 'serif' }}>{username}</span></h2>
          <MyProjects />
        </Col>
        {/* profile */}
        <Col sm={12} md={4} className='text-center'>
          <Profile />
        </Col>
      </Row>
    </>
  )
}

export default Dashboard
