import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import TryCatch from "../utils/TryCatch.js";

export const isAuth = TryCatch(async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please Login First",
    });
  }

  const decodedData = jwt.verify(token, process.env.JWT_SECRET);

  req.user = await User.findById(decodedData.id);

  next();
});
