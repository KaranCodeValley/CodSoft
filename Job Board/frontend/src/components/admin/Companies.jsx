import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setsearchCompanyByText } from '@/redux/companySlice'

const Companies = () => {
  useGetAllCompanies();
  const [input, setInput] = useState("")
    const navigate = useNavigate();
  const dispatch = useDispatch();

    useEffect(() => {
      dispatch(setsearchCompanyByText(input))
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

        

        <Button onClick={()=>navigate("/admin/companies/create")} className={"bg-blue-700 text-white "}>New Company</Button>

        </div>
        <div className=''>
        <CompaniesTable />

        </div>
      </div>
    </div>
  )
}

export default Companies
