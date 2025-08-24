import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, TrendingUp, Users, Briefcase, Award } from 'lucide-react'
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

  const stats = [
    { icon: TrendingUp, value: "10K+", label: "Active Jobs" },
    { icon: Users, value: "50K+", label: "Job Seekers" },
    { icon: Briefcase, value: "500+", label: "Companies" },
    { icon: Award, value: "95%", label: "Success Rate" }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-soft border border-blue-100 animate-fade-in-up">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-blue-700 font-semibold text-sm">Find Your Dream Jobs Here</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                Search, Apply &
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Upskill
              </span>
              <span className="text-gray-900"> And </span>
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Grow
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover thousands of job opportunities with all the information you need. 
              Its your future. Come find it. Manage all your job applications from start to finish.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative flex items-center bg-white rounded-2xl shadow-strong border border-gray-200 overflow-hidden hover:shadow-strong transition-all duration-300">
                <div className="flex-1 px-6 py-4">
                  <input 
                    onChange={(e) => setQuery(e.target.value)} 
                    type="text" 
                    placeholder="Find Your Dream Jobs..."
                    className="w-full outline-none border-none text-lg placeholder-gray-400 bg-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && searchJobHandler()}
                  />
                </div>
                <Button 
                  onClick={searchJobHandler} 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-r-2xl transition-all duration-300 hover:shadow-lg"
                >
                  <Search className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-gray-100 mb-4 group-hover:shadow-medium transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Popular Searches */}
          <div className="pt-8 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <p className="text-sm text-gray-500 mb-4">Popular searches:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Frontend Developer', 'Backend Developer', 'Data Scientist', 'UI/UX Designer'].map((tag, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(tag);
                    searchJobHandler();
                  }}
                  className="px-4 py-2 bg-white/60 backdrop-blur-sm hover:bg-white/80 text-gray-700 hover:text-blue-600 rounded-full text-sm font-medium border border-gray-200 hover:border-blue-300 transition-all duration-200 hover:shadow-soft"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection