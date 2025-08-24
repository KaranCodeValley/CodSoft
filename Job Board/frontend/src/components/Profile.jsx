import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Contact, Mail, Pen, MapPin, Calendar, Download, Briefcase, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDIalog from "./UpdateProfileDIalog";
import { useSelector } from "react-redux";
import useGetAllAppliedJobs from "@/hooks/useGetAllAppliedJobs";

const Profile = () => {
  useGetAllAppliedJobs();
  const [open,setOpen] = useState(false)
  const isResume = true;
  const {user} = useSelector(store=>store.auth)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 mb-8 animate-fade-in-up">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-6 lg:space-y-0">
            <div className="flex items-start space-x-6">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-white shadow-medium">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="profile"
                  />
                </Avatar>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-medium">
                  <Star className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{user?.fullname}</h1>
                  <p className="text-lg text-gray-600 max-w-md">{user?.profile?.bio || "No bio available"}</p>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-blue-500" />
                    <span>{user?.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Contact className="w-4 h-4 text-green-500" />
                    <span>{user?.phoneNumber}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-purple-500" />
                    <span>India</span>
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={() => setOpen(true)} 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
            >
              <Pen className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Star className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Skills & Expertise</h2>
          </div>
          
          {user?.profile?.skills && user?.profile?.skills.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {user?.profile?.skills.map((item, index) => (
                <Badge
                  key={index}
                  className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-blue-200 px-4 py-2 text-sm font-medium rounded-full"
                >
                  {item}
                </Badge>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">No skills added yet</p>
              <Button 
                onClick={() => setOpen(true)}
                variant="outline" 
                className="mt-3 border-blue-300 text-blue-600 hover:bg-blue-50"
              >
                Add Skills
              </Button>
            </div>
          )}
        </div>

        {/* Resume Section */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 mb-8 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center">
              <Download className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Resume</h2>
          </div>
          
          {isResume && user?.profile?.resume ? (
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Download className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{user?.profile?.resumeOriginalName}</p>
                  <p className="text-sm text-gray-500">Resume uploaded</p>
                </div>
              </div>
              <a
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg shadow-medium hover:shadow-strong transition-all duration-300"
                target="_blank"
                href={user?.profile?.resume}
              >
                Download
              </a>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 mb-4">No resume uploaded yet</p>
              <Button 
                onClick={() => setOpen(true)}
                variant="outline" 
                className="border-green-300 text-green-600 hover:bg-green-50"
              >
                Upload Resume
              </Button>
            </div>
          )}
        </div>

        {/* Applied Jobs Section */}
        <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Applied Jobs</h2>
          </div>
          
          <AppliedJobTable />
        </div>
      </div>
      
      <UpdateProfileDIalog open={open} setOpen={setOpen}/>
    </div>
  );
};

export default Profile;
