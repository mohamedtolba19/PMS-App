import React from 'react'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return  <>
   <div className="container-auth">
    <div className="container-fluid">
        <div className="row">
            <div className="col-md-5">
                <div className="logo-container">

                </div>
                <Outlet/>
            </div>
        </div>
    </div>
   </div>
  
  </>
}
