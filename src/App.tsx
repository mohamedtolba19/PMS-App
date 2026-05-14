import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AuthLayout from './Modules/SharedComponents/Components/AuthLayout/AuthLayout'
import NotFound from './Modules/SharedComponents/Components/NotFound/NotFound'
import Login from './Modules/Authentication/Components/Login/Login'
import Register from './Modules/Authentication/Components/Register/Register'
import VerifyAccount from './Modules/Authentication/Components/VerifyAccount/VerifyAccount'
import ForgetPass from './Modules/Authentication/Components/ForegetPass/ForgetPass'
import ResetPass from './Modules/Authentication/Components/ResetPass/ResetPass'
import MasterLayout from './Modules/SharedComponents/Components/MasterLayout/MasterLayout'
import TaskList from './Modules/Task/Components/TaskList/TaskList'
import TaskData from './Modules/Task/Components/TaskData/TaskData'
import Dashboard from './Modules/Dashboard/Components/Dashboard/Dashboard'
import ProjectList from './Modules/Projects/Components/ProjectList/ProjectList'
import ProjectData from './Modules/Projects/Components/ProjectData/ProjectData'



function App() {

  const router = createBrowserRouter([
{
  path:"" ,
  element:<AuthLayout/>,
  errorElement:<NotFound/>,
  children:[
    {index:true , element:<Login/>} ,
    {path:"register" , element:<Register/>} ,
    {path:"verify-account" , element:<VerifyAccount/>} ,
    {path:"forget-pass" , element:<ForgetPass/>} ,
    {path:"reset-pass" , element:<ResetPass/>} ,
  ]

},
{
  path:"dashboard" ,
  element:<MasterLayout/>,
  errorElement:<NotFound/>,
  children:[
    {index:true , element : <Dashboard/>},
    {path:"project-list" , element:<ProjectList/>} ,
    {path:"project-data" , element:<ProjectData/>} ,
    {path:"task-list" , element:<TaskList/>} ,
    {path:"task-data" , element:<TaskData/>} ,
  ]

}


  ])
 

  return  <>
  <RouterProvider router={router}>

  </RouterProvider>
  
  
  </>
}

export default App
