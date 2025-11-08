import React, { useContext, useEffect, useState } from 'react';
import { Button, FloatingLabel, Form, Modal } from 'react-bootstrap';
import { server_url } from '../service/server_url';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { editUserProjectAPI } from '../service/allAPI';
import { editProjectResponseContext } from '../ContextAPI/ContextShare';

function EditProject({ project }) {

  const { editProjectResponse, setEditProjectResponse } = useContext(editProjectResponseContext)

  const [show, setShow] = useState(false);
  const [projectData, setProjectData] = useState({
    id: project?._id || "",
    title: project?.title || "",
    languages: project?.languages || "",
    github: project?.github || "",
    overview: project?.overview || "",
    website: project?.website || "",
    projectImage: ""
  });

  const handleShow = () => {
    // Reset form to current project values
    setProjectData({
      id: project?._id,
      title: project?.title,
      languages: project?.languages,
      github: project?.github,
      overview: project?.overview,
      website: project?.website,
      projectImage: ""
    });
    setPreview("");
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (projectData.projectImage) {
      setPreview(URL.createObjectURL(projectData.projectImage));
    } else {
      setPreview("")
    }
  }, [projectData.projectImage])

  const handleUpdate = async () => {
    const { id, title, languages, overview, github, website, projectImage } = projectData;

    if (!title || !languages || !overview || !github || !website) {
      return toast.info("Please fill all the fields");
    }

    const reqBody = new FormData();
    reqBody.append("title", title);
    reqBody.append("languages", languages);
    reqBody.append("overview", overview);
    reqBody.append("github", github);
    reqBody.append("website", website);

    // Append file only if a new one is selected
    if (projectImage) {
      reqBody.append("projectImage", projectImage);
    } else {
      reqBody.append("projectImage", project?.projectImage);
    }

    const token = sessionStorage.getItem("token");
    if (!token) return toast.warning("Please Login First");

    try {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      };
      const result = await editUserProjectAPI(id, reqBody, reqHeader);

      if (result.status === 200) {
        toast.success("Project Updated Successfully");
        setEditProjectResponse(result.data);
        handleClose();
      } else {
        toast.warning(result.response?.data || "Update Failed");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something Went Wrong");
    }
  };

  return (
    <>

      <button className='btn text-dark me-3' style={{ height: "43px" }} onClick={handleShow}><i className="fa-solid fa-pen-to-square"></i></button>
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size='lg' >
        <Modal.Header closeButton>
          <Modal.Title>Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <label>
                <input style={{ display: "none" }} type="file" onChange={e => setProjectData({ ...projectData, projectImage: e.target.files[0] })} />
                <img height={"350px"} width={"100%"} src={preview ? preview : `${server_url}/uploads/${project?.projectImage}`} alt="" />
              </label>
            </div>
            <div className="col-6">
              <Form>
                <FloatingLabel controlId="floatingInput1" label="Project Title" className='mb-3' >
                  <Form.Control type="text" placeholder="Project Title" value={projectData?.title} onChange={e => setProjectData({ ...projectData, title: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput2" label="Language Used" className='mb-3' >
                  <Form.Control type="text" placeholder="Language Used" value={projectData?.languages} onChange={e => setProjectData({ ...projectData, languages: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput3" label="Overview" className='mb-3' >
                  <Form.Control type="text" placeholder="Overview" value={projectData?.overview} onChange={e => setProjectData({ ...projectData, overview: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput4" label="Github" className='mb-3' >
                  <Form.Control type="text" placeholder="Github" value={projectData?.github} onChange={e => setProjectData({ ...projectData, github: e.target.value })} />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput5" label="Website" className='mb-3' >
                  <Form.Control type="text" placeholder="Website" value={projectData?.website} onChange={e => setProjectData({ ...projectData, website: e.target.value })} />
                </FloatingLabel>
              </Form>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} className='btn btn-danger'>Cancel</Button>
          <Button variant="primary" className='btn btn-info' onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditProject;