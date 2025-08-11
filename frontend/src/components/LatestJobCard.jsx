import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCard = ({job}) => {
  const navigate = useNavigate();
  return (
    <div  onClick={()=> navigate(`/description/${job._id}`)} className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>
        <div className=''>
        <h1 className='font-medium text-lg mt-2'>{job?.company?.name}</h1>
        <p className='text-sm text-gray-600'>India</p>
        </div>
        <div>
            <h1 className='text-lg font-bold mt-1'>{job?.title}</h1>
            <p className='text-sm text-gray-600'>{job?.description}</p>
        </div>
        <div className='flex items-center gap-3 mt-4'>
            <Badge className={"text-blue-500 font-bold  border-gray-200"} variant={"ghost"}> {job?.position} Position</Badge>
            <Badge className={"text-red-500 font-bold border-gray-200"} variant={"ghost"}> {job?.jobType}</Badge>
            <Badge className={"text-green-500 font-bold border-gray-200"} variant={"ghost"}> {job?.salary} LPA</Badge>
        </div>

    </div>
  )
}

export default LatestJobCard