import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import ProjectCard from '../Components/ProjectCard'
import { Col, Row } from 'react-bootstrap'
import { getAllProjectAPI } from '../service/allAPI'

function Projects() {

  const [allProjects, setAllProjects] = useState([])
  const [searchKey, setSearchKey] = useState("")

  const getAllProject = async () => {

    const token = sessionStorage.getItem("token")

    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }

      try {
        // API call
        const result = await getAllProjectAPI(searchKey, reqHeader)
        // console.log(result);

        if (result.status == 200) {
          setAllProjects(result.data)
        } else {
          console.log(result);
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  useEffect(() => {
    getAllProject()
  }, [searchKey])

  // console.log(searchKey);
  // console.log(allProjects);

  return (
    <>
      <Header />
      <div className="projects mt-5">
        <h1 className='text-center mb-5'>All Projects</h1>
        <div className="d-flex justify-content-center align-items-center">
          <div className="d-flex border w-50 rounded mb-3">
            <input type="text" className='form-control' placeholder='search by technologies' onChange={e => setSearchKey(e.target.value)} />
            <i style={{ marginLeft: '-50px' }} className="fa-solid fa-magnifying-glass fa rotate-90 mt-2"></i>
          </div>
        </div>
      </div>
      <Row className="container-fluid ms-5">
        {
          allProjects?.length > 0
            ? allProjects.map(project => (<Col sm={12} md={6} lg={4} className='mt-5'><ProjectCard project={project} /></Col>))
            : <p className='text-danger fe-bolder ms-2'>Nothing to display</p>
        }
      </Row>
    </>
  )
}

export default Projects
