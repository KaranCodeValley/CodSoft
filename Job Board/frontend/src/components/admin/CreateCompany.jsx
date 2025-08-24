import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "@/constant";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";

const CreateCompany = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [companyName, setCompanyName] = useState()

  const RegisterNewCompany = async () => {
    try {
      const res = await axios.post(`${COMPANY_API_ENDPOINT}/register`,{companyName},{
        headers:{
            "Content-Type": "application/json",
        },
        withCredentials:true
      });

      if(res.data.success){
        dispatch(setSingleCompany(res.data.company))
        toast.success("Company created successfully");
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);

      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <div className="my-10 ">
          <h1 className="font-bold text-3xl">Company Name</h1>
          <p className="text-gray-500 font-medium">
            What will you name your company? You can update the name later too
          </p>
        </div>

        <Label className={"font-semibold"}>Company Name: </Label>
        <Input
          type="text"
          onChange={(e)=> setCompanyName(e.target.value)}
          className={"my-2 "}
          placeholder={"Google, Microsoft, etc...."}
        />

        <div className="flex items-center gap-2 my-10">
          <Button
            onClick={() => navigate("/admin/companies")}
            className={"shadow-xl "}
            variant={"outline"}
          >
            Cancel
          </Button>
          <Button
            onClick={RegisterNewCompany}
            className={"shadow-xl bg-blue-700 text-white "}
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateCompany;
