import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { MapPin, Clock, Building2, ArrowRight } from 'lucide-react'

const LatestJobCard = ({job}) => {
  const navigate = useNavigate();
  
  return (
    <div 
      onClick={() => navigate(`/description/${job._id}`)} 
      className="group cursor-pointer bg-white rounded-2xl shadow-soft border border-gray-100 p-6 hover:shadow-strong transition-all duration-300 hover-lift"
    >
      {/* Company Info */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center border border-gray-100 group-hover:border-blue-200 transition-colors duration-200">
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 mb-1">
            {job?.company?.name || "Company Name"}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>India</span>
          </div>
        </div>
      </div>

      {/* Job Title & Description */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
          {job?.title || "Job Title"}
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
          {job?.description || "Job description goes here..."}
        </p>
      </div>

      {/* Job Details */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <Badge className="bg-blue-50 text-blue-700 border-blue-200 font-medium px-3 py-1 rounded-full">
            {job?.position || "1"} Position
          </Badge>
          <Badge className="bg-green-50 text-green-700 border-green-200 font-medium px-3 py-1 rounded-full">
            {job?.jobType || "Full-time"}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <Badge className="bg-purple-50 text-purple-700 border-purple-200 font-medium px-3 py-1 rounded-full">
            ₹{job?.salary || "10"} LPA
          </Badge>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>Posted recently</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">Click to view details</span>
        <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
          <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </div>
  )
}

export default LatestJobCard