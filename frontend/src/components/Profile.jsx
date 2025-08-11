import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Contact, Mail, Pen } from "lucide-react";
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
    <div>
      <Navbar />
      <div className="mx-auto max-w-7xl bg-white border border-gray-300 rounded-2xl my-5 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center ">
            <Avatar className="h-24 w-24">
              <AvatarImage
                src={user?.profile?.profilePhoto}
                alt="profile"
              />
            </Avatar>
            <div className="ml-3">
              <h1 className="font-bold text-xl">{user?.fullname}</h1>
              <p className="text-md text-gray-800 ">{user?.profile?.bio}</p>
            </div>
          </div>
          <div>
            <Button onClick={()=> setOpen(true)} className="text-right" variant={"outline"}>
              <Pen className="border-gray-300" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-3 my-1">
          <Mail />
          <span>{user?.email}</span>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <Contact />
          <span>{user?.phoneNumber}</span>
        </div>
        <div>
          <h1 className="font-semibold mt-6">Skills</h1>
          {user?.profile?.skills.length != 0 ? (
           user?.profile?.skills.map((item, index) => (
              <Badge
                className={"border-gray-200 mr-2 bg-black text-white "}
                key={index}
              >
                {item}
              </Badge>
            ))
          ) : (
            <p>N/A</p>
          )}
        </div>

        <div className="grid w-full max-w-sm items-center mt-4 gap-1.5">
          <Label className={"text-md font-bold"}>Resume</Label>
          {isResume ? (
            <a
              className="text-blue-600 cursor-pointer hover:underline"
              target="blamk"
              href={user?.profile?.resume}
            >
               {user?.profile?.resumeOriginalName} 
            </a>
          ) : (
            <span>No applicabe</span>
          )}
        </div>
      </div>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl">
        <h1 className="font-bold mt-5 text-lg mb-3">Applied Jobs</h1>
        <AppliedJobTable />
      </div>
      <UpdateProfileDIalog open={open} setOpen={setOpen}/>
    </div>
  );
};

export default Profile;
