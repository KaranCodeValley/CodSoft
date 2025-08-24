import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import { Button } from './ui/button'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSearchQuery } from '@/redux/jobSlice'
import { Code, Palette, Database, Brain, Smartphone, Globe, Zap, Rocket } from 'lucide-react'

const categories = [
    { name: "Frontend Developer", icon: Code, color: "from-blue-500 to-cyan-500" },
    { name: "Backend Developer", icon: Database, color: "from-green-500 to-emerald-500" },
    { name: "Full Stack Developer", icon: Globe, color: "from-purple-500 to-pink-500" },
    { name: "Data Scientist", icon: Brain, color: "from-orange-500 to-red-500" },
    { name: "Graphic Designer", icon: Palette, color: "from-pink-500 to-rose-500" },
    { name: "AI /ML Engineer", icon: Zap, color: "from-indigo-500 to-purple-500" },
    { name: "Mobile Developer", icon: Smartphone, color: "from-teal-500 to-green-500" },
    { name: "DevOps Engineer", icon: Rocket, color: "from-gray-700 to-gray-900" },
]

const CategoryCarasoul = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchQuery(query))
        navigate('/browse')
    }

    return (
        <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Explore by <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Category</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover opportunities in your field of expertise. Click on any category to explore available positions.
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                    {categories.map((category, index) => (
                        <div 
                            key={index} 
                            className="group cursor-pointer animate-fade-in-up"
                            style={{animationDelay: `${index * 0.1}s`}}
                            onClick={() => searchJobHandler(category.name)}
                        >
                            <div className="relative overflow-hidden bg-white rounded-2xl shadow-soft border border-gray-100 p-6 text-center hover:shadow-strong transition-all duration-300 hover-lift">
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                
                                {/* Icon */}
                                <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl mb-4 shadow-medium group-hover:shadow-strong transition-all duration-300`}>
                                    <category.icon className="w-8 h-8 text-white" />
                                </div>
                                
                                {/* Category name */}
                                <h3 className="relative text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors duration-200">
                                    {category.name}
                                </h3>
                                
                                {/* Hover effect */}
                                <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-blue-200 transition-all duration-300"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Alternative Carousel for smaller screens */}
                <div className="lg:hidden">
                    <Carousel className="w-full max-w-4xl mx-auto">
                        <CarouselContent>
                            {categories.map((category, index) => (
                                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                    <div 
                                        className="group cursor-pointer p-4"
                                        onClick={() => searchJobHandler(category.name)}
                                    >
                                        <div className="relative overflow-hidden bg-white rounded-2xl shadow-soft border border-gray-100 p-6 text-center hover:shadow-strong transition-all duration-300">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                            
                                            <div className={`relative inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl mb-3 shadow-medium`}>
                                                <category.icon className="w-7 h-7 text-white" />
                                            </div>
                                            
                                            <h3 className="relative text-base font-semibold text-gray-900">
                                                {category.name}
                                            </h3>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50" />
                        <CarouselNext className="bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50" />
                    </Carousel>
                </div>

                {/* Call to action */}
                <div className="text-center mt-16 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
                    <p className="text-gray-600 mb-6">Can't find your category?</p>
                    <Button 
                        onClick={() => navigate('/browse')}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
                    >
                        Browse All Jobs
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default CategoryCarasoul