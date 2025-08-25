import { User } from "../models/userSchema.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateTokenSync } from "../utils/generateToken.js";
import { sendOTPEmail } from "../utils/sendMail.js";





export const requestOTP = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  let user = await User.findOne({ email });

  // If user not found → create new one
  if (!user) {
    user = await User.create({ email });
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Save OTP with expiry (5 minutes)
  user.otp = otp;
  user.otpExpires = Date.now() + 5 * 60 * 1000;
  await user.save();

  // Send OTP to email
  await sendOTPEmail(email, otp);

  res.json({ message: "OTP sent to your email" });
});


export const verifyOTP = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  // Check OTP match and expiry
  if (user.otp !== otp || Date.now() > user.otpExpires) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }

  // Clear OTP after successful verification
  user.otp = null;
  user.otpExpires = null;

 const token = generateTokenSync(user._id, user.email);
  res.cookie('Usertoken', token, { httpOnly: true, sameSite: 'None', secure: true });


  await user.save();

  res.json({ message: "Login successful", user,token });
});