import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'

import { useNavigate } from 'react-router-dom'

import { useDispatch } from 'react-redux'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJObs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'

const AdminJobs = () => {

    useGetAllAdminJObs();
  const [input, setInput] = useState("")
    const navigate = useNavigate();
  const dispatch = useDispatch();

    useEffect(() => {
      dispatch(setSearchJobByText(input))
    },[input])


  return (
    <div>
      <Navbar/>
      <div className='max-w-6xl mx-auto my-10 '>
        <div className='flex items-center justify-between my-10'>

        <Input
        className={"w-fit"}
        onChange={(e)=> setInput(e.target.value)}
        placeholder="filter by name"/>

        

        <Button onClick={()=>navigate("/admin/jobs/create")} className={"bg-blue-700 text-white "}>Add Jobs</Button>

        </div>
        <div className=''>
        <AdminJobsTable/>

        </div>
      </div>
    </div>
  )
}

export default AdminJobs
