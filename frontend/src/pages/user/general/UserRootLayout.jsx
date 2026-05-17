import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import ScrollToTop from '../component/ScrollToTop'

const UserRootLayout = () => {
  return (
    <div>
      <Navbar/>
    <div>
      <ScrollToTop/>
      <Outlet/>
    </div>
    <Footer/>
    </div>
  )
}

export default UserRootLayout
