import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const Register = async (req, res) => {
  try {
    const { fullname, email, password, phoneNumber, role } = req.body;

    if (!fullname || !email || !password || !phoneNumber || !role) {
      return res
        .status(400)
        .json({ message: "Please fill in all fields.", success: false });
    }

    // Handle file upload if provided
    let profilePhotoUrl = "";
    if (req.file) {
      const fileUri = getDataUri(req.file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
      profilePhotoUrl = cloudResponse.secure_url;
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exists with this email.",
        success: false,
      });
    }

    //encrytping the password
    const hashPassword = await bcrypt.hash(password, 10);

    //create a new user
    await User.create({
      fullname,
      email,
      phoneNumber,
      role,
      password: hashPassword,
      profile: {
        profilePhoto: profilePhotoUrl,
      },
    });

    return res.status(201).json({
      message: "User created successfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal Server Error", success: false });
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Please fill in all fields.",
        success: false,
      });
    }

    //check email
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Incorrect Email or Password",
        success: false,
      });
    }

    //check password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(400).json({
        message: "Incorrect Email or Password",
        success: false,
      });
    }

    //check role
    if (role !== user.role) {
      return res.status(400).json({
        message: "Account does not exist with this role",
        success: false,
      });
    }

    const token = await jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    user = {
      _id: user._id,
      email: user.email,
      role: user.role,
      phoneNumber: user.phoneNumber,
      fullname: user.fullname,
      profile: user.profile,
    };

    //send cookie
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
      })
      .json({
        user,
        message: `Welcome Back, ${user.fullname}`,
        success: true,
      });
  } catch (error) {
    console.log(error);
  }
};


export const logout = async (req,res) => {
    try {
        return res.status(200).cookie("token", "", {maxAge:0}).json({
            message: "Logged out successfully",
            success: true,
        })
        
    } catch (error) {
        console.log(error);
        
    }
}

export const updateProfile = async (req,res) => {
    try {

        const {fullname, email, phoneNumber, bio, skills} = req.body;
        const file = req.file;

        //cloudinary upload
        const fileUri= getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);


        let skillsArray;
        if(skills){
            skillsArray = skills.split(",");
        }

        
        const userId = req.id; //get user id from middleware authentication

        let user = await User.findById(userId);

        if(!user){
            return res.status(404).json({
                message: "User not found",
                success: false,
            })
        }

        //updating user
        if(fullname) user.fullname = fullname;
        if(email) user.email = email;
        if(phoneNumber) user.phoneNumber = phoneNumber;
        if(bio) user.profile.bio = bio;
        if(skills) user.profile.skills = skillsArray


        //resume upload
        if(cloudResponse){
          user.profile.resume = cloudResponse.secure_url
          user.profile.resumeOriginalName = file.originalname 
        } //save the cloudinary url and save the original file name


        await user.save();

        user = {
            _id : user._id,
            fullname : user.fullname,
            email : user.email,
            phoneNumber : user.phoneNumber,
            role : user.role,
            profile : user.profile
        }

        return res.status(200).json({
            message: "Profile updated successfully",
            success: true,
            user,
        })
        
    } catch (error) {
        console.log(error);
        
    }
}