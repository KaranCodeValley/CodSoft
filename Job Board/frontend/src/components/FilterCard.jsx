import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { data } from 'react-router-dom'
import { Label } from './ui/label'
import { useDispatch } from 'react-redux'
import { setSearchQuery } from '@/redux/jobSlice'

const filterData = [
    {
        filterType: "Location",
        array : ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"]
    },
     {
        filterType: "Industry",
        array : ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Scientist", "Data Analyst"]
    },
     {
        filterType: "Salary",
        array : ["0-25k", "42k-1lakh", "1lakh-5lakh"]
    }
]

const FilterCard = () => {
    const [selectedValue , setSelectedValue] = useState('');
    const dispatch = useDispatch();
    const changeHandler = (value) =>{
        setSelectedValue(value)
    }
    useEffect(()=>{
        dispatch(setSearchQuery(selectedValue))
        
    },[selectedValue])
  return (
    <div>
        <h1 className="text-2xl font-bold">Filter Jobs</h1>
        <hr  className='mt-3'/>
        <RadioGroup value={selectedValue} onValueChange={changeHandler} className={"mt-5"}>
            {
                filterData.map((data,index) => (
                    <div>
                        <h1 className="font-bold text-lg">{data.filterType}</h1>
                        {
                            data.array.map((item, idx) => {
                            const itemId = `k${index}-${idx}`
                                return   (
                                 <div className='flex gap-2 items-center my-2'>
                                    <RadioGroupItem id={itemId} value={item}/>
                                    <Label htmlFor={itemId}>{item}</Label>
                                </div>
                            )})
                        }
                    </div>
                ))
            }
        </RadioGroup>

    </div>
  )
}

export default FilterCard