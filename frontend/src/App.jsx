
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Dashboard from './Pages/Dashboard'
import Projects from './Pages/Projects'
import Auth from './Pages/Auth'
import Footer from './Components/Footer'
import { useContext } from 'react'
import { TokenAuthContext } from './ContextAPI/TokenAuth'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

  const { isAuthorized, setIsAuthorized } = useContext(TokenAuthContext)

  return (
    <>
      <ToastContainer position='bottom-right' autoClose={2000} theme="colored" />
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/dashboard' element={isAuthorized ? <Dashboard /> : <Home />} />
        <Route path='/projects' element={isAuthorized ? <Projects /> : <Home />} />
        <Route path='/*' element={<Navigate to={'/'} />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
