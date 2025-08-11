import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import { Button } from './ui/button'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSearchQuery } from '@/redux/jobSlice'

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Data Scientist",
    "Graphic Designer",
    "AI /ML Engineer",
]


const CategoryCarasoul = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

      const searchJobHandler = (query) =>{
        dispatch(setSearchQuery(query))
        navigate('/browse')
    
      }

  return (
    <div>
        <Carousel className={"w-full max-w-xl mx-auto my-20"}>
            <CarouselContent>
                {
                    category.map((item,index) => (
                        <CarouselItem className="md:basis-1/2 lg-basis-1/3">
                            <Button onClick={()=>searchJobHandler(item)} className={"bg-black text-white cursor-pointer"} variant={"outline"}>{item}</Button>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>

    </div>
  )
}

export default CategoryCarasoul