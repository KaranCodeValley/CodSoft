import { Bookmark } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({job}) => {
  const navigate = useNavigate();
  

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference/(24*60*60*1000))
  }

  
  return (
    <div className="shadow-xl rounded-md bg-white border-gray-200  gap-5 p-5 overflow-x-auto">
        <div className="flex items-center justify-between">
        <p>{daysAgoFunction(job?.createdAt) === 0 ? "Today": `${daysAgoFunction(job?.createdAt)} days ago`}</p>
      <Button variant="outline" className={"rounded-full"} size={"icon"}>
        <Bookmark />
      </Button>
        </div>

      <div className="flex  items-center gap-2 my-2">
        <Button className={"p-6 border-gray-200"} variant={"outline"} size={"icon"}>
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <div>
        <h1 className="font-bold text-lg">{job?.company?.name}</h1>
        <p className="font-semibold">India</p>
        </div>
      </div>

        <div>
            <h1 className="font-bold text-lg my-2">{job?.title}</h1>
            <p className="text-sm text-gray-600">{job?.description}</p>
        </div>
        <div className="flex items-center gap-2 mt-4">
            <Badge className={"text-blue-600 font-bold border-gray-200 " } variant={"ghost"}>{job?.position} Positions</Badge>
             <Badge className={"text-red-600 font-bold border-gray-200 " } variant={"ghost"}>{job?.jobType}</Badge>
              <Badge className={"text-green-600 font-bold border-gray-200 " } variant={"ghost"}>{job?.salary}LPA</Badge>

        </div>

        <div className="flex items-center gap-2 mt-4 ">
            <Button onClick={()=> navigate(`/description/${job?._id}`)} variant={"outline"} className={""}>Details</Button>
            <Button variant={"outline"} className={"bg-blue-700 text-white"}>Save for Later</Button>
        </div>

    </div>
  );
};

export default Job;
