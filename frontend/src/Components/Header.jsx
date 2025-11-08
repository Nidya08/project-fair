import React, { useContext } from 'react'
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom'
import { TokenAuthContext } from '../ContextAPI/TokenAuth';

function Header({ insideDashboard }) {
  
  const navigate = useNavigate()

  const { isAuthorized, setIsAuthorized } = useContext(TokenAuthContext)

  const handleLogout = () => {
    sessionStorage.removeItem("username")
    sessionStorage.removeItem("token")
    setIsAuthorized(false)
    navigate('/')
  }
  
  return (
    <>
      <Navbar className="bg-info">
        <Container>
          <Navbar.Brand>
            <Link to={'/'} style={{ TextDecoder: 'none', color: "white", fontWeight: "bold", fontSize: "25px" }}><i className="fa-solid fa-list-check me-2"></i>Project-Fair</Link>
          </Navbar.Brand>
          {
            insideDashboard && <Button onClick={handleLogout} className='btn btn-outline-light text-light'>Logout</Button>
          }
        </Container>
      </Navbar>
    </>
  )
}

export default Header
