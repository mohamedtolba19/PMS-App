import React from 'react'
import Navbar from '../Navbar/Navbar'
import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'

export default function MasterLayout() {
  return <>
   
   <div className="master">
    <div className="sidebar-container">

    </div>
    <div className="master-content">
        <Navbar/>
        <Header/>
        <Outlet/>
    </div>
   </div>
  
  </>
}
