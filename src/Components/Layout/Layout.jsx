import React from 'react'
import Navber from '../Navbar/Navber'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/footer'
const Layout = () => {
  return (
    <div>
    <Navber />
    <Outlet />
    <Footer /> 

    </div>
  )
}

export default Layout