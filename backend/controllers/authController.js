import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import TryCatch from "../utils/TryCatch.js";
import jwt from "jsonwebtoken";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

export const register = TryCatch(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }

  let user = await User.findOne({ email });
  if (user) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  const options = {
    expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };

  res
    .status(201)
    .cookie("token", token, options)
    .json({
      success: true,
      message: "Registration Successful & Logged In",
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
});

export const login = TryCatch(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Please provide email and password" });
  }

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid Credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  const options = {
    expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };

  res
    .status(200)
    .cookie("token", token, options)
    .json({
      success: true,
      message: `Welcome back, ${user.name}`,
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
});

export const myProfile = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    user,
  });
});

export const logout = TryCatch(async (req, res) => {
  res
    .status(200)
    .cookie("token", null, {
      expires: new Date(Date.now()),
      httpOnly: true,
    })
    .json({
      success: true,
      message: "Are you sure you want to logout?",
    });
});

export const updateProfile = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { name } = req.body;

  if (name) user.name = name;
  console.log("File received by Multer:", req.file);

  if (req.file) {
    const fileUrl = await uploadOnCloudinary(req.file.path);
    console.log("URL from Cloudinary:", fileUrl);
    if (fileUrl) {
      user.profilePic = fileUrl;
    }
  }

  await user.save();

  res.json({
    message: "Profile Updated Successfully",
    user,
  });
});
