import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogOut, User2, Briefcase, Building2, Home, Search, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";
import { USER_API_END_POINT } from "@/constant";
import { setUser } from "@/redux/authSlice";
import { useState } from "react";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-medium group-hover:shadow-strong transition-all duration-300">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  JobSearch
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Find Your Dream Job</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {user && user.role === "recruiter" ? (
                <>
                  <li>
                    <Link 
                      to="/admin/companies" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Companies</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/admin/jobs" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Jobs</span>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link 
                      to="/" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/jobs" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Jobs</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/browse" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <Search className="w-4 h-4" />
                      <span>Browse</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            {/* Auth Buttons */}
            {!user ? (
              <div className="flex items-center space-x-3">
                <Link to="/login">
                  <Button variant="outline" className="px-6 py-2 rounded-lg border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg shadow-medium hover:shadow-strong transition-all duration-200">
                    Sign Up
                  </Button>
                </Link>
              </div>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Avatar className="cursor-pointer w-10 h-10 border-2 border-gray-200 hover:border-blue-500 transition-all duration-200 hover:shadow-medium">
                    <AvatarImage src={user?.profile?.profilePhoto} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white font-semibold">
                      {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </PopoverTrigger>
                <PopoverContent className="w-80 bg-white border border-gray-200 rounded-2xl shadow-strong p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="w-16 h-16 border-2 border-blue-100">
                      <AvatarImage src={user?.profile?.profilePhoto} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xl font-semibold">
                        {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-lg">{user?.fullname}</h4>
                      <p className="text-sm text-gray-600">{user?.profile?.bio || "No bio available"}</p>
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {user?.role === "recruiter" ? "Recruiter" : "Job Seeker"}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {user && user.role === "student" && (
                      <Button variant="ghost" className="w-full justify-start text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                        <User2 className="w-4 h-4 mr-3" />
                        <Link to="/profile">View Profile</Link>
                      </Button>
                    )}
                    <Button 
                      onClick={logoutHandler} 
                      variant="ghost" 
                      className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 space-y-2 animate-fade-in-up">
            <ul className="space-y-2">
              {user && user.role === "recruiter" ? (
                <>
                  <li>
                    <Link 
                      to="/admin/companies" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Companies</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/admin/jobs" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Jobs</span>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link 
                      to="/" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/jobs" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Jobs</span>
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/browse" 
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Search className="w-4 h-4" />
                      <span>Browse</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>
            
            {!user && (
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-center py-2 rounded-lg border-gray-300 hover:border-blue-500 hover:text-blue-600">
                    Login
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2 rounded-lg">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
