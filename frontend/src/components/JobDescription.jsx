import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLY_API_ENDPOINT, JOB_API_ENDPOINT } from "@/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import store from "@/redux/store";
import toast from "react-hot-toast";

const JobDescription = () => {
  const params = useParams();
  const jobId = params.id;
  const {singleJob} = useSelector(store=>store.job);
  const {user} = useSelector(store=>store.auth);
  const dispatch = useDispatch();
  const isInitiallyApplied = singleJob?.applications?.some(application => application.applicant === user?._id) || false;
  const [isApplied, setIsApplied] = useState(isInitiallyApplied)


  const applyJobHandler =  async () => {
    try {

      const res = await axios.get(`${APPLY_API_ENDPOINT}/apply/${jobId}`,{withCredentials: true})
      console.log(res.data);
      
      if(res.data.success){
        setIsApplied(true) //update the local state
        const updateSingleJob = {...singleJob, applications:[...singleJob.applications, {applicant:user?._id}]}
        dispatch(setSingleJob(updateSingleJob)) //real time update of job application --applicant number will be increased--
        toast.success(res.data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
      
    }
  }



    useEffect(()=>{
        const fetchSingleJob = async () => {
            try {

                const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {withCredentials:true})
                
                    if(res.data.success){
                      dispatch(setSingleJob(res.data.job));
                      setIsApplied(res.data.job.applications.some(application => application.applicant == user?._id))
                    }

            } catch (error) {
                console.log(error);
                
            }
        }
        fetchSingleJob();
    },[jobId, dispatch, user?._id])


  return (
    <div className="max-w-7xl mx-auto my-15">
      <h1 className="font-bold text-2xl">{singleJob?.title}</h1>
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xl my-5">
          <Badge
            className={"text-blue-600 font-bold border-gray-200 "}
            variant={"ghost"}
          >
            {singleJob?.position} Positions
          </Badge>
          <Badge
            className={"text-red-600 font-bold border-gray-200 "}
            variant={"ghost"}
          >
            {singleJob?.jobType}
          </Badge>
          <Badge
            className={"text-green-600 font-bold border-gray-200 "}
            variant={"ghost"}
          >
            {singleJob?.salary} LPA
          </Badge>
        </div>
        <div>
          <Button onClick={isInitiallyApplied ? null : applyJobHandler} disabled={isInitiallyApplied} className={`rounded-lg text-white ${isInitiallyApplied ? 'bg-green-600 cursor-not-allowed' : "text-white bg-blue-600 rounded-lg cursor-pointer"}`}>
            
            {
                isInitiallyApplied ? "Applied" : "Apply Now"
            }
          </Button>
        </div>
      </div>
        <h1 className="border-b-2 border-b-gray-300 font-bold py-4 mb-5 text-lg ">Job Description</h1>
        <div className="flex flex-col gap-1">
<h1 className="font-bold my-1">Role: <span className="pl-4  text-gray-800 font-medium">{singleJob?.title}</span></h1>
<h1 className="font-bold my-1">Location: <span className="pl-4  text-gray-800 font-medium">{singleJob?.location}</span></h1>
<h1 className="font-bold my-1">Description: <span className="pl-4 font-medium text-gray-800">{singleJob?.description}</span></h1>
<h1 className="font-bold my-1">Experience: <span className="pl-4 font-medium text-gray-800">{singleJob?.position} yrs</span></h1>
<h1 className="font-bold my-1">Salary: <span className="pl-4 font-medium text-gray-800">{singleJob?.salary} LPA</span></h1>
<h1 className="font-bold my-1">Total Applicants: <span className="pl-4 font-medium text-gray-800">{singleJob?.applications?.length}</span></h1>
<h1 className="font-bold my-1">Posted Date: <span className="pl-4 font-medium text-gray-800">{singleJob?.createdAt.split("T")[0]}</span></h1>
        </div>
    </div>
  );
};

export default JobDescription;
