import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { addProjectAPI } from '../service/allAPI';
import { addProjectResponseContext } from '../ContextAPI/ContextShare';

function AddProject() {

  const { addProjectResponse, setAddProjectResponse } = useContext(addProjectResponseContext)

  const [projectData, setProjectData] = useState({
    title: "", languages: "", overview: "", github: "", website: "", projectImage: ""
  })

  const [fileStatus, setFileStatus] = useState(false)
  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (projectData.projectImage.type == 'image/png' || projectData.projectImage.type == 'image/jpeg' || projectData.projectImage.type == 'image/jpg') {
      setFileStatus(false)
      setPreview(URL.createObjectURL(projectData.projectImage))
    }
    else {
      setFileStatus(true)
      setProjectData({ ...projectData, projectImage: "" })
    }
  }, [projectData.projectImage])

  const [show, setShow] = useState(false)

  const handleClose = () => {
    setShow(false);
    setProjectData({ title: "", languages: "", overview: "", github: "", website: "", projectImage: "" })
    setPreview("")
  }

  const handleShow = () => setShow(true);

  const handleAddProject = async () => {
    const { title, languages, overview, github, website, projectImage } = projectData
    if (!title || !languages || !overview || !github || !website || !projectImage) {
      toast.info("Please fill all the Fields")
    } else {
      const reqBody = new FormData()
      reqBody.append("title", title)
      reqBody.append("languages", languages)
      reqBody.append("overview", overview)
      reqBody.append("github", github)
      reqBody.append("website", website)
      reqBody.append("projectImage", projectImage)

      // reqHeader - content type - multipart/form-data
      const token = sessionStorage.getItem("token")

      if (token) {
        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }

        // api call
        try {
          const result = await addProjectAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Project Created Successfully")
            handleClose()
            setAddProjectResponse(result.data)
          } else {
            toast.warning(result.response.data)
          }
        } catch (err) {
          console.log(err);
        }
      }
    }
  }

  return (
    <>
      <Button variant="primary" onClick={handleShow} className='btn btn-info'>Add Project</Button>
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size='lg'>
        <Modal.Header closeButton>
          <Modal.Title>Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <label>
                <input style={{ display: "none" }} type="file" onChange={e => setProjectData({ ...projectData, projectImage: e.target.files[0] })} />
                <img height={"350px"} width={"100%"} src={preview ? preview : "https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg"} alt="" />
              </label>
              {
                fileStatus && <div className='mt-3 text-danger'>Please upload the folowing file extensions(png,jpg,jpeg)</div>
              }
            </div>
            <div className="col-6">
              <Form>
                <FloatingLabel controlId="floatingInput1" label="Project Title" className='mb-3' >
                  <Form.Control type="text" placeholder="Project Title" onChange={e => setProjectData({ ...projectData, title: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput2" label="Language Used" className='mb-3' >
                  <Form.Control type="text" placeholder="Language Used" onChange={e => setProjectData({ ...projectData, languages: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput3" label="Overview" className='mb-3' >
                  <Form.Control type="text" placeholder="Overview" onChange={e => setProjectData({ ...projectData, overview: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput4" label="Github" className='mb-3' >
                  <Form.Control type="text" placeholder="Github" onChange={e => setProjectData({ ...projectData, github: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput5" label="Website" className='mb-3' >
                  <Form.Control type="text" placeholder="Website" onChange={e => setProjectData({ ...projectData, website: e.target.value })} />
                </FloatingLabel>
              </Form>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} className='btn btn-danger'>Cancel</Button>
          <Button variant="primary" className='btn btn-info' onClick={handleAddProject}>Add</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddProject
