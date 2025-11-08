import React, { useContext, useEffect, useState } from 'react'
import AddProject from './AddProject'
import { deleteProjectAPI, getUserProjectAPI } from '../service/allAPI'
import { addProjectResponseContext, editProjectResponseContext } from '../ContextAPI/ContextShare'
import EditProject from './EditProject'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function MyProjects() {

  const { addProjectResponse, setAddProjectResponse } = useContext(addProjectResponseContext)
  const { editProjectResponse, setEditProjectResponse } = useContext(editProjectResponseContext)

  const [allProjects, setAllProjects] = useState([])

  const getUserProject = async () => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }
      try {
        // API call
        const result = await getUserProjectAPI(reqHeader)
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
    getUserProject()
  }, [addProjectResponse, editProjectResponse])

  const handleDelete = async (pid) => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
      // API call
      try {
        const result = await deleteProjectAPI(pid, reqHeader)
        if (result.status == 200) {
          getUserProject()
        } else {
          toast.warning(result.response.data)
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  return (
    <>
      <div className="card shadow mt-5 ms-3 p-3">
        <div className="d-flex">
          <h2 style={{ fontSize: '25px' }}>My Projects</h2>
        </div>
        <div className="ms-auto">
          <AddProject />
        </div>
        {
          allProjects?.length > 0 ? allProjects.map((project, index) => (
            <div key={index} className="mt-4 border container-fluid d-flex p-3">
              <h3 className='text-info' style={{ fontSize: '25px', fontFamily: '-moz-initial' }}>{project?.title}</h3>
              <div className="ms-auto d-flex">
                <EditProject project={project} />
                <a href={project?.github} className='me-3 btn text-dark' target='_blank'><i className="fa-brands fa-github"></i> </a>
                <button className='btn text-dark' onClick={() => handleDelete(project?._id)}><i className="fa-solid fa-trash"></i></button>
              </div>
            </div>
          )) :
            <p className='text-danger fw-bolder'>No Projects Added Yet....</p>
        }
      </div>
    </>
  )
}

export default MyProjects
