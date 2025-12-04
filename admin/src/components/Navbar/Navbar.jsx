import React from 'react'
import './Navbar.css'
import navlogo from '../../assets/logo.png'
import navProfile from '../../assets/photo_2017-04-07_10-02-39.jpg'
const Navbar = () => {
  return (
    <div className='navbar'>
    <img src={navlogo} alt='' className='nav-logo'/>
    <p>SHOPPER</p>
    <img src={navProfile}  className='nav-profile' alt='' />
    </div>
  )
}

export default Navbar