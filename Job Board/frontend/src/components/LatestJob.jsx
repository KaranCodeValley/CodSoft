import React from 'react'
import LatestJobCard from './LatestJobCard'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { ArrowRight, Briefcase, TrendingUp } from 'lucide-react'

const LatestJob = () => {
  const navigate = useNavigate();
  const {allJobs} = useSelector(store=>store.job);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700 font-medium text-sm">Latest Opportunities</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Job Openings</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the most recent job opportunities from top companies. 
            Find your perfect match and take the next step in your career.
          </p>
        </div>

        {/* Jobs Grid */}
        {allJobs.length <= 0 ? (
          <div className="text-center py-16 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
              <Briefcase className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Jobs Available</h3>
            <p className="text-gray-600 mb-6">Check back later for new opportunities</p>
            <Button 
              onClick={() => navigate('/browse')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl"
            >
              Browse All Jobs
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {allJobs.slice(0, 6).map((job, index) => (
                <div 
                  key={job._id} 
                  className="animate-fade-in-up"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <LatestJobCard job={job} />
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              <Button 
                onClick={() => navigate('/browse')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 group"
              >
                <span className="mr-2">View All Jobs</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default LatestJob