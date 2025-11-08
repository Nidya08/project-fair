import React, { useContext, useState } from 'react'
import { Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginAPI, registerAPI } from '../service/allAPI';
import { TokenAuthContext } from '../ContextAPI/TokenAuth';


function Auth({ register }) {

    const navigate = useNavigate()

    const isRegisterForm = register ? true : false
    const { isAuthorized, setIsAuthorized } = useContext(TokenAuthContext)

    const [userData, setUserData] = useState({
        username: "", email: "", password: ""
    })

    // console.log(userData);

    const handleRegister = async (e) => {
        e.preventDefault()
        const { username, email, password } = userData
        if (!username || !email || !password) {
            toast.info("Please fill missing fields")
        } else {
            // api call
            try {
                const result = await registerAPI(userData)
                if (result.status == 200) {
                    toast.success(`${result.data.username} has successfully registered`)
                    navigate('/login')
                    setUserData({ username: "", email: "", password: "" })
                }
                else {
                    toast.warning(result.response.data)
                }
            } catch (err) {
                console.log(err);
            }
        }
    }

    // login
    const handleLogin = async (e) => {
        e.preventDefault()
        const { email, password } = userData
        if (!email || !password) {
            toast.info("Please fill all the fields")
        }
        else {
            try {
                // proceed to  api call
                const result = await loginAPI({ email, password })
                if (result.status == 200) {
                    sessionStorage.setItem("username", result.data.existingUser.username)
                    sessionStorage.setItem("token", result.data.token)
                    setIsAuthorized(true)
                    navigate('/')
                    setUserData({ email: "", password: "" })

                }
                else {
                    toast.warning(result.response.data)
                }
            } catch (err) {
                console.log(err);

            }
        }
    }

    return (
        <>
            <div style={{ marginTop: "50px" }} className="d-flex justify-content-center align-items-center">
                <div className="container w-75">
                    <Link to={'/'} style={{ textDecoration: "none", color: "blue", fontWeight: "bolder" }}><i class="fa-solid fa-arrow-left"></i>Back to Home</Link>
                    <div className="card shadow p-3 bg-info">
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <img src="https://img.freepik.com/free-vector/login-concept-illustration_114360-739.jpg" alt="" width={"100%"} />
                            </div>
                            <div className="col-lg-6">
                                <div className="d-flex align-items-center flex-column">
                                    <h1 className='fw-bolder text-light mt-2 mb-4'><i class="fa-solid fa-list-check me-2"></i>Project-Fair</h1>
                                    <h5>
                                        {
                                            isRegisterForm ? 'Sign up to your account' : 'Sign in to your account'
                                        }
                                        <Form className='mb-3 text-dark mt-2'>
                                            {
                                                isRegisterForm && <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                                    <Form.Control size="md" type="email" placeholder="Enter your username"
                                                        onChange={e => setUserData({ ...userData, username: e.target.value })} value={userData.username} autoComplete="username"/>
                                                </Form.Group>
                                            }
                                            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                                                <Form.Control size="md" type="email" placeholder="Enter your email"
                                                    onChange={e => setUserData({ ...userData, email: e.target.value })} value={userData.email} autoComplete='email' />
                                            </Form.Group>
                                            <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                                                <Form.Control size="md" type="password" placeholder="Enter your password"
                                                    onChange={e => setUserData({ ...userData, password: e.target.value })} value={userData.password} autoComplete="current-password" />
                                            </Form.Group>
                                            {
                                                isRegisterForm
                                                   ? <div className='mt-3'>
                                                        <button className='btn btn-warning' onClick={handleRegister}>Sign Up</button>
                                                        <p className='text-light fw-bolder mt-2'>Already have an account ? Click here to <Link to={'/login'} style={{ textDecoration: "none", color: "green" }}>Sign In</Link></p>
                                                    </div>
                                                    : <div className='mt-3'>
                                                        <button className='btn btn-warning' onClick={handleLogin}>Sign In</button>
                                                        <p className='text-light fw-bolder mt-2'>Create a new account ? Click here to <Link to={'/register'} style={{ textDecoration: "none", color: "red" }}>Sign Up</Link></p>
                                                    </div>
                                            }
                                        </Form>
                                    </h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Auth
