import React, { useState } from 'react'
import Card from 'react-bootstrap/Card';
import sampProjectimg from '../assets/images/projectimg1.jpg'
import { Col, Modal, Row } from 'react-bootstrap';
import { server_url } from '../service/server_url';

function ProjectCard({ project }) {
  
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Card style={{ width: '18rem', height: '18rem', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', borderRadius: '8px' }}>
        <Card.Img variant="top" src={`${server_url}/uploads/${project?.projectImage}`} onClick={handleShow} style={{ width: '100%', height: '12rem', objectFit: 'cover' }} />
        <Card.Body>
          <Card.Title>{project?.title}</Card.Title>
        </Card.Body>
      </Card>
      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <img src={`${server_url}/uploads/${project?.projectImage}`} width={"100%"} alt="" /></Col>
            <Col md={6}>
              <h1 className='text-success fw-bolder' style={{fontSize:'25px'}}>{project?.title}</h1>
              <h3 className='text-warning fw-bolder' style={{fontSize:'15px'}}>Languages : {project?.languages}</h3>
              <p className='text-dark fw-bolder'><span>Overview:</span>{project?.overview}</p>
            </Col>
          </Row>
          <div>
            <a href={project?.github} target='-blank' className='me-3 btn text-dark'><i className="fa-brands fa-github fa-2x"></i></a>
            <a href={project?.website} target='-blank' className='me-3 btn text-dark'><i className="fa-solid fa-link fa-2x"></i></a>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default ProjectCard
