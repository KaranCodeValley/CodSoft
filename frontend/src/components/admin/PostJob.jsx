import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import toast from "react-hot-toast";
import axios from "axios";
import { JOB_API_ENDPOINT } from "@/constant";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";


const companyArray = []


const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    jobType: "",
    location: "",
    position: 0,
    experience: "",
    companyId: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {companies} = useSelector(store => store.company)

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };


  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find((company) => company.name.toLowerCase() === value)
    setInput({...input, companyId: selectedCompany._id})
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
        setLoading(true);
        const res = await axios.post(`${JOB_API_ENDPOINT}/post`, input, {
            headers: {
                "Content-Type" : "application/json"
            },
            withCredentials:true
        })
        
        if(res.data.success){
            toast.success("Job posted successfully");
            navigate("/admin/jobs")
        }
        
    } catch (error) {
        console.log(error);
        toast.error(error.response.data.message)
        
    }finally{
        setLoading(false)
    }
    
  }

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center w-screen my-5">
        <form onSubmit={submitHandler} className="p-8 max-w-4xl border-gray-200 shadow-xl rounded-lg">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input
                type={"text"}
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>Description</Label>
              <Input
                type={"text"}
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>Requirements</Label>
              <Input
                type={"text"}
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>Salary</Label>
              <Input
                type={"text"}
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                type={"text"}
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>JobType</Label>
              <Input
                type={"text"}
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>Experience</Label>
              <Input
                type={"text"}
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>
            <div>
              <Label>No of Position</Label>
              <Input
                type={"number"}
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className={
                  "focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                }
              />
            </div>

            {
                companies.length > 0 && (
                 <Select onValueChange ={selectChangeHandler}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a Company" />
      </SelectTrigger>
      <SelectContent className={"bg-white text-black "}>
        <SelectGroup>
            {
                companies.map((company) => {
                    return (
                         <SelectItem value={company?.name?.toLowerCase()}>{company.name}</SelectItem>
         
                    )
                })
            }
          
         
        </SelectGroup>
      </SelectContent>
    </Select>

                    
                ) 
            }
          </div>
         
          {
            loading ? <Button className={"w-full my-4  bg-blue-700 text-white "}><Loader2 className="w-4 h-4 mr-4 animate-spin"/>Please Wait</Button> :  <Button className={"w-full my-4 bg-blue-700 text-white"}>Post New Job</Button>
          }
          {
            companies.length === 0 && <p className="text-red-500 font-bold text-xs my-3 text-center">*No Company found, please register a company</p>
          }
        </form>
      </div>
    </div>
  );
};

export default PostJob;
