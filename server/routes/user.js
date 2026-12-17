const express=require("express")
const {RegisterUser, otpVerification, Login, resendOtp, sendOTP, verifyOTP, changePassword, logOut, getUser, addAddress, getAddress, placeOrder,}= require("../Controller/user");
const UserRouter=express.Router();
const { authUser } = require("../middleware/auth");
const router=express.Router();
const jwt = require("jsonwebtoken");

UserRouter.post("/SignUp",RegisterUser);
UserRouter.post("/otpVerification",otpVerification);
UserRouter.post("/login",Login);
UserRouter.post("/resend-otp", resendOtp);
UserRouter.post('/password-change',sendOTP,);
UserRouter.post('/otp-verify',verifyOTP);
UserRouter.patch('/update-password',changePassword);
UserRouter.post('/logout',logOut)
UserRouter.get("/getUser", authUser, getUser);
UserRouter.post("/addAddress", authUser, addAddress);
UserRouter.get("/getAddress", authUser, getAddress);
UserRouter.post("/placeOrder", authUser, placeOrder);

router.get("/check-auth", (req, res) => {
  const token = req.cookies.userToken;
  if (!token) return res.json({ isAuthenticated: false });

  try {
    jwt.verify(token, process.env.SECREAT_KEY);
    return res.json({ isAuthenticated: true });
  } catch {
    return res.json({ isAuthenticated: false });
  }
})

  

module.exports={
    UserRouter,router
}
