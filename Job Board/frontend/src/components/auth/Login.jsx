import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/constant";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2, Mail, Lock, User, Briefcase, GraduationCap } from "lucide-react";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const { loading } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        navigate("/");
        console.log();
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      
      <div className="flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-medium">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-strong border border-gray-100 p-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <form onSubmit={submitHandler} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    value={input.email}
                    onChange={changeEventHandler}
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    value={input.password}
                    onChange={changeEventHandler}
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-gray-700">I am a</Label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      checked={input.role === "student"}
                      onChange={changeEventHandler}
                      value="student"
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                      input.role === "student" 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <GraduationCap className="w-6 h-6 mx-auto mb-2" />
                      <span className="font-medium">Student</span>
                    </div>
                  </label>
                  
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      checked={input.role === "recruiter"}
                      onChange={changeEventHandler}
                      value="recruiter"
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                      input.role === "recruiter" 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <Briefcase className="w-6 h-6 mx-auto mb-2" />
                      <span className="font-medium">Recruiter</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              {loading ? (
                <Button 
                  disabled
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium shadow-medium hover:shadow-strong transition-all duration-300"
                >
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Signing In...
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium shadow-medium hover:shadow-strong transition-all duration-300"
                >
                  Sign In
                </Button>
              )}

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <span className="text-gray-600 text-sm">
                  Don't have an account?{" "}
                  <Link 
                    to="/signup" 
                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    Sign up
                  </Link>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
