import React, { useEffect, useState } from 'react'
import { Collapse } from 'react-bootstrap';
import { FaArrowDown } from "react-icons/fa";
import { getUserDetailsAPI, updateUserDetailsAPI } from '../service/allAPI';
import { ToastContainer, toast } from 'react-toastify';
import { server_url } from '../service/server_url';
import 'react-toastify/dist/ReactToastify.css';
import './Profile.css'

function Profile() {

  const [open, setOpen] = useState(false)
  const [userData, setUserData] = useState({})

  const [updateData, setUpdateData] = useState({
    github: "",
    linkedin: "",
    profile: "",
  });

  const [preview, setPreview] = useState("")
  const [isEdit, setIsEdit] = useState(false)
  const [profile, setProfile] = useState(false)
  const [removePhoto, setRemovePhoto] = useState(false)

  useEffect(() => {
    userDetails()

  }, [])

  useEffect(() => {
    // Update the state when userData changes
    if (userData) {
      setUpdateData({
        github: userData.github || '',
        linkedin: userData.linkedin || '',
        profile: userData.profile || '',
      });
    }
  }, [userData]);

  useEffect(() => {
    if (updateData.profile && typeof updateData.profile !== "string") {
      setPreview(URL.createObjectURL(updateData.profile))
    } else {
      setPreview("")
    }
  }, [updateData.profile])

  const userDetails = async () => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`
      }
      try {
        const result = await getUserDetailsAPI(reqHeader)
        if (result.status == 200) {
          setUserData(result.data)
        } else {
          toast.warning(result.response.data)
        }
      } catch (err) {
        console.log(err);
      }
    }

  }
  const handleUpdate = async () => {
    const { github, linkedin, profile } = updateData;

    if (!github || !linkedin) {
      toast.warning("Please fill all the Fields");
      return;
    }

    const reqBody = new FormData();
    reqBody.append("github", github);
    reqBody.append("linkedin", linkedin);

    if (profile) {
      reqBody.append("profile", profile); // Include profile image if updated
    }
    if (removePhoto) {
      reqBody.append("removePhoto", "true");
    }

    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`,
      };
      try {
        const result = await updateUserDetailsAPI(reqBody, reqHeader);
        if (result.status === 200) {
          toast.success("Profile Updated Successfully");
          userDetails()// Refresh the profile data
          setIsEdit(false)
          setProfile(false)
        } else {
          toast.error(result.response.data);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleRemovePhoto = () => {
    setPreview(null);
    setUserData({ ...userData, profile: "" });
    setRemovePhoto(true);
  };

  console.log(updateData.profile);

  return (
    <>
      <div className='mt-3'>
        <div className="card shadow p-3 me-2 bg-info">
          <div className="d-flex justify-content-between">
            <h1 className='text-light m-3' style={{ fontSize: '20px' }}>Profile</h1>
            <button onClick={() => setOpen(!open)} className='arrow-btn text-info mt-2'><FaArrowDown /></button>
          </div>
          <Collapse in={open}>
            <div className="mt-3 container-fluid p-5 bg-light border rounded">
              {isEdit
                ? (
                  <label style={{ cursor: 'pointer' }}>
                    <input type="file" style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setUpdateData({ ...updateData, profile: file });
                          setPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                    <img className="profilepic opacity-50" src={
                      preview
                        ? preview
                        : userData.profile
                          ? `${server_url}/uploads/${userData.profile}`
                          : "https://cdn.vectorstock.com/i/500p/11/69/blank-avatar-profile-picture-vector-45161169.jpg"
                    }
                      alt="profile"
                    />
                  </label>
                )
                : (
                  <img className="profilepic" src={
                    userData.profile
                      ? `${server_url}/uploads/${userData.profile}`
                      : "https://cdn.vectorstock.com/i/500p/11/69/blank-avatar-profile-picture-vector-45161169.jpg"
                  }
                    alt="profile"
                  />
                )}
              {isEdit
                ? <button onClick={handleRemovePhoto} className='remove-btn'>✖</button>
                : ''
              }
              <div className='mt-4 text-dark'>
                {isEdit
                  ? <p style={{ fontWeight: 'bold' }}>Github : <input type="text" placeholder='Github Link' className='form-control' value={updateData.github} onChange={e => setUpdateData({ ...updateData, github: e.target.value })} /></p>
                  : <p>Github : <span className='text-info ms-2'>{userData.github}</span></p>
                }
                {isEdit
                  ? <p style={{ fontWeight: 'bold' }}>Linkedin : <input type="text" placeholder='LinkedIn Link' className='form-control' value={updateData.linkedin} onChange={e => setUpdateData({ ...updateData, linkedin: e.target.value })} /></p>
                  : <p>Linkedin : <span className='text-info ms-2'>{userData.linkedin}</span></p>
                }
                <div className="d-grid mt-5">
                  {isEdit
                    ? <button onClick={handleUpdate} className='save-btn'>Save information</button>
                    : <button onClick={() => setIsEdit(true)} className='save-btn'>Edit</button>
                  }
                </div>
              </div>
            </div>
          </Collapse>
        </div>
      </div>
    </>
  )
}

export default Profile


