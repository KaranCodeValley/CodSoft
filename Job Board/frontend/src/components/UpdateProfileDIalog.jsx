import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/constant";
import { setUser } from "@/redux/authSlice";
import toast from "react-hot-toast";

const UpdateProfileDIalog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const [input, setInput] = useState({
    fullname: user?.fullname,
    email: user?.email,
    phoneNumber: user?.phoneNumber,
    bio: user?.profile?.bio,
    skills: user?.profile?.skills?.map((skill) => skill),
    file: user?.profile?.resume,
  });
  const dispatch = useDispatch();

  //for basic upload
  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  //for file upload
  const fileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if(res.data.success){
        dispatch(setUser(res.data.user))
        toast.success(res.data.message)
      }
      setOpen(false)
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
    }finally{
      setLoading(false)
    }
    setOpen(false);
    console.log(input);

  }

  return (
    <div>
      <Dialog open={open} className="">
        <DialogContent
          className="text-black bg-white sm:max-w-[425px]"
          onInteractOutside={() => setOpen(false)}
        >
          <DialogHeader>
            <DialogTitle>Update Profile</DialogTitle>
          </DialogHeader>
          <form onSubmit={submitHandler}>
            <div className="grid gap-4 py-5">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="fullname" className={"text-right"}>
                  Name
                </Label>
                <Input
                  id="fullname"
                  value={input.fullname}
                  onChange={changeHandler}
                  name="fullname"
                  type="text"
                  className={"col-span-3"}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className={"text-right"}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={input.email}
                  onChange={changeHandler}
                  className={"col-span-3"}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phoneNumber" className={"text-right"}>
                  phoneNumber
                </Label>
                <Input
                  id="phoneNumber"
                  value={input.phoneNumber}
                  name="phoneNumber"
                  onChange={changeHandler}
                  className={"col-span-3"}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="bio" className={"text-right"}>
                  bio
                </Label>
                <Input
                  id="bio"
                  name="bio"
                  input={input.bio}
                  onChange={changeHandler}
                  className={"col-span-3"}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="skills" className={"text-right"}>
                  skills
                </Label>
                <Input
                  id="skills"
                  value={input.skills}
                  onChange={changeHandler}
                  name="skills"
                  className={"col-span-3"}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className={"text-right"}>
                  Resume
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="application/pdf"
                  onChange={fileHandler}
                  className={"col-span-3"}
                />
              </div>
            </div>
            <DialogFooter>
              {loading ? (
                <Button className={"w-full bg-blue-700 text-white my-4 "}>
                  <Loader2 className="mr-4 h-4 w-4 animate-spin" />
                  Please wait
                </Button>
              ) : (
                <Button
                  type="submit"
                  className={"w-full bg-blue-700 text-white my-4"}
                >
                  Update
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateProfileDIalog;
