import React from 'react'
import Navbar from './components/shared/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './components/auth/Login'
import SIgnup from './components/auth/SIgnup'
import Home from './components/Home'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CreateCompany from './components/admin/CreateCompany'
import CompanySetUp from './components/admin/CompanySetUp'
import AdminJobs from './components/admin/AdminJobs'
import PostJob from './components/admin/PostJob'
import Applicants from './components/admin/Applicants'
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Home/>
  },
  {
    path: '/login',
    element: <Login/>
  },
  {
    path: '/signup',
    element: <SIgnup/>
  },{
    path: '/jobs',
    element: <Jobs/>
  },{
    path: '/browse',
    element: <Browse/>
  },{
    path: '/profile',
    element: <Profile/>
  },{
    path: '/description/:id',
    element: <JobDescription/>
  },
  //admin page
  {
    path:'/admin/companies',
    element:<Companies/>
  },
  {
    path:'/admin/companies/create',
    element:<CreateCompany/>
  },{
    path:'/admin/companies/:id',
    element: <CompanySetUp/>
  },{
    path:'admin/jobs',
    element: <AdminJobs/>
  },{
    path:'/admin/jobs/create',
    element: <PostJob/>
  },{
    path:'/admin/jobs/:id/applicants',
    element: <Applicants/>
  }
])

const App = () => {
  return (
    <>
    <RouterProvider  router= {appRouter}/>
    
    </>
    
  )
}

export default App