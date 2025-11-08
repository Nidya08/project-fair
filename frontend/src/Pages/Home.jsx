import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import titleImage from '../assets/images/projectfairImage1.gif'
import ProjectCard from '../Components/ProjectCard'
import './Home.css'
import { useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getHomeProjectAPI } from '../service/allAPI'

function Home() {
  const [allProjects, setAllProjects] = useState([])

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    getHomeProjects()
    if (sessionStorage.getItem("token")) {
      setIsLoggedIn(true)
    } else {
      setIsLoggedIn(false)
    }
  }, [])

  const getHomeProjects = async () => {
    const result = await getHomeProjectAPI()
    if (result.status == 200) {
      setAllProjects(result.data)
    } else {
      console.log(result);
    }
  }

  console.log(allProjects);

  const handleProjectsPage = () => {
    if (sessionStorage.getItem("token")) {
      navigate('/projects')
    } else {
      toast.warning("Please login to explore our Projects")
    }
  }
  return (
    <>
      <div className="container-fluid rounded bg-info">
        <Row className='d-flex align-items-center justify-content-between p-5'>
          <Col sm={12} md={6} className="text-md-start text-center">
            <h1 style={{ fontSize: "80px" }} className='head-1 fw-bolder text-light'><i className="fa-solid fa-list-check me-2"></i>Project-Fair</h1>
            <p className='text-light'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore mollitia, eligendi doloremque, voluptas explicabo beatae aperiam ipsum magnam fugit deleniti distinctio, nihil cum quisquam quo dignissimos odio debitis molestiae delectus.</p>
            {
              isLoggedIn ?
                <Link to={'/dashboard'} className='btn btn-warning'>Manage your Projects</Link> :
                <Link to={'/login'} className='btn btn-warning'>Start to Explore</Link>
            }
          </Col>
          <Col sm={12} md={6} className="text-md-end text-center">
            <img src={titleImage} alt="" width="500px" />
          </Col>
        </Row>
      </div>
      <div className="all-projects mt-sm-4">
        <h1 className='text-info text-center fs-1'>Explore Projects</h1>
        <marquee scrollamount={15}>
          <Row className='mt-3'>
            {
              allProjects.length > 0
                ? allProjects.map(project => (<Col sm={12} md={6} lg={4}><ProjectCard project={project} /></Col>))
                : null
            }
          </Row>
        </marquee>
        <div className="d-flex justify-content-center text-dark mt-5 btn">
          <p className='fs-3' onClick={handleProjectsPage}>View more projects...</p>
        </div>
      </div>
    </>
  )
}

export default Home
