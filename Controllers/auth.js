const jwt = require("jsonwebtoken")
const Users = require("../Models/user.model");
const OTP = require("../Models/otp.model")

const { responseOnSuccess, responseOnFailuire } = require("../utils/response");
const uploadImage = require("../config/cloudnary.config");
const sendOTP = require("../utils/mail")

const Signup = async (req, res) => {
    
    try{
        const { email, password } = req.body;
        const file = req.file.path;
         const result = await uploadImage(file);
        const user = await Users.findOne({email})

        if(user){
           responseOnSuccess(res, 204, "user already exist");
        }

        let otp = Math.floor(100000 + Math.random() * 900000); 

        await OTP.create({
          email,
          otp,
          expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });

        

        await sendOTP(email, otp);

        

        const newUser = await Users.create({
            email, password, profileImage: result.secure_url
        })

        

        responseOnSuccess(res, 200, "user created", newUser);

    }catch(err){
      responseOnFailuire(res, 400, "user not created", err);
    }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;


    const user = await Users.findOne({ email });

    if(!user){
      responseOnFailuire(res, 400, "User not found");
    }


    if (user.email!==email||user.password!==password) {
      responseOnFailuire(res, 402, "Invalid credential");
      
    }
  
    const token = await jwt.sign({id: user._id, role: user.role}, process.env.jwt_secret, {expiresIn: "7d"})
    responseOnSuccess(res, 200, "Login successfuly", token);

  } catch (err) {
    responseOnFailuire(res, 400, "user not Logedin",err);
  }
};

const Profile = async (req, res) => {
      try {
        const user = req.user;   
           if(!user){
            responseOnFailuire(res, 400, "User not found");
           }

           responseOnSuccess(res, 200, "User Profile fetched", user);
      } catch (err) {
        responseOnFailuire(res, 400, "Profile is not created", err);
      }
}

const adminAccess = (req, res) => { 
  try {
    responseOnSuccess(res, 200, "Admin Dashboard");
    
  } catch (err) {
    responseOnFailuire(res, 400, "Unauthorized User", err);
  }
};

const UpdateProfileImage = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("id:", userId)
    const file = req.file.path;

    const result = await uploadImage(file);
    console.log("url:", result.secure_url);

    const updatedUser = await Users.findByIdAndUpdate(userId, {
      profileImage: result.secure_url,
    });

    responseOnSuccess(res, 200, "User Profile Image Updated", updatedUser.profileImage);
  } catch (err) {
    responseOnFailuire(res, 400, "ProfileImage is not updated", err);
  }
};



module.exports = { Signup, Login, Profile, adminAccess, UpdateProfileImage };