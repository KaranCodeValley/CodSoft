import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { Search, Filter, Briefcase, TrendingUp } from 'lucide-react'
import { Button } from './ui/button'

const Browse = () => {
  useGetAllJobs();
  const {allJobs} = useSelector(store=>store.job);
  const dispatch = useDispatch()
  
  useEffect(()=> {
    return () => {
      dispatch(setSearchQuery(""));
    }
  })
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Navbar/>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
            <Search className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700 font-medium text-sm">Search Results</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Amazing Jobs</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore thousands of job opportunities and find the perfect match for your skills and career goals.
          </p>
        </div>

        {/* Search Stats & Filters */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-blue-600" />
                <span className="text-gray-600">Found</span>
                <span className="text-2xl font-bold text-gray-900">{allJobs.length}</span>
                <span className="text-gray-600">jobs</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-gray-600">Updated</span>
                <span className="font-semibold text-gray-900">Today</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="border-gray-300 hover:border-blue-500 hover:text-blue-600">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" className="border-gray-300 hover:border-blue-500 hover:text-blue-600">
                Sort By
              </Button>
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        {allJobs.length === 0 ? (
          <div className="text-center py-20 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Jobs Found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria or check back later for new opportunities.</p>
            <Button 
              onClick={() => window.history.back()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl"
            >
              Go Back
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allJobs.map((job, index) => (
              <div 
                key={job._id} 
                className="animate-fade-in-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <Job job={job} />
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {allJobs.length > 6 && (
          <div className="text-center mt-16 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
            >
              Load More Jobs
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Browse
