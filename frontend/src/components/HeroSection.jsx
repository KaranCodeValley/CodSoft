import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () =>{
    dispatch(setSearchQuery(query))
    navigate('/browse')

  }
  return (
    <div className='text-center'>
        <div className='flex flex-col gap-5 my-10'>

            <span className='px-4 mx-auto py-2 rounded-full bg-gray-200 text-blue-600 font-medium'>Find Your Dream Jobs Here</span>
            <h1 className='text-5xl font-bold'>Search, Apply & <br/> Upskill <span className='text-purple-800'>And Grow</span></h1>
            <p className='text-black text-sm'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Harum omnis dolor laboriosam est incidunt? Fuga?</p>
            <div className='flex w-[40%] shadow-lg border border-gray-200 rounded-full items-center gap-4 mx-auto '>
                <input onChange={(e)=> setQuery(e.target.value)} type="text" placeholder='Find Your Dream Jobs'
                className='outline-none border-none w-full px-6 py-4 ' />
                <Button onClick={searchJobHandler} className={"rounded-r-full h-14  w-14 text-white  bg-blue-700"}>
                    <Search className=''/>
                </Button>
            </div>
        </div>
    </div>
  )
}

export default HeroSection