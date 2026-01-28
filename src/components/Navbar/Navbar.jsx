import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className='container-fluid'>
      <img src={logo} className='logo'/>
      <ul>
        <li className='nav-items'>Home</li>
        <li className='nav-items'>Webinar</li>
        <li className='nav-items'>About Us</li>
        <li className='nav-items'>Courses</li>
        <li className='nav-items'>FAQ's</li>
        <li className='nav-items'>Reviews</li>
        <li className='nav-items'>Contact Us</li>
        <li className='nav-items'><button className='btn'><FaUser /> Login</button></li>
      </ul>
    </nav>
  )
}

export default Navbar
