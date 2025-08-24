import { Bookmark, MapPin, Clock, Building2, ArrowRight, Calendar, DollarSign, Users } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({job}) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference/(24*60*60*1000))
  }

  const handleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  }
  
  return (
    <div className="group cursor-pointer bg-white rounded-2xl shadow-soft border border-gray-100 p-6 hover:shadow-strong transition-all duration-300 hover-lift">
      {/* Header with time and bookmark */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>
            {daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}
          </span>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className={`rounded-full hover:bg-gray-100 transition-colors duration-200 ${
            isBookmarked ? 'text-blue-600' : 'text-gray-400'
          }`}
          onClick={handleBookmark}
        >
          <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </Button>
      </div>

      {/* Company Info */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center border border-gray-100 group-hover:border-blue-200 transition-colors duration-200">
            <Avatar className="w-10 h-10">
              <AvatarImage src={job?.company?.logo} />
            </Avatar>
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
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {job?.description || "Job description goes here..."}
        </p>
      </div>

      {/* Job Details */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <Badge className="bg-blue-50 text-blue-700 border-blue-200 font-medium px-3 py-1 rounded-full">
            <Users className="w-3 h-3 mr-1" />
            {job?.position || "1"} Position
          </Badge>
          <Badge className="bg-green-50 text-green-700 border-green-200 font-medium px-3 py-1 rounded-full">
            <Calendar className="w-3 h-3 mr-1" />
            {job?.jobType || "Full-time"}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <Badge className="bg-purple-50 text-purple-700 border-purple-200 font-medium px-3 py-1 rounded-full">
            <DollarSign className="w-3 h-3 mr-1" />
            ₹{job?.salary || "10"} LPA
          </Badge>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
        <Button 
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/description/${job?._id}`);
          }} 
          variant="outline" 
          className="flex-1 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
        >
          View Details
        </Button>
        <Button 
          variant="outline" 
          className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 transition-all duration-200"
        >
          Save Job
        </Button>
      </div>

      {/* Hover indicator */}
      <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-blue-200 transition-all duration-300 pointer-events-none"></div>
    </div>
  );
};

export default Job;
