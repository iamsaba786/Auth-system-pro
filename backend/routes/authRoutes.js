import express from "express";
import {
  register,
  login,
  myProfile,
  logout,
  updateProfile,
} from "../controllers/authController.js";
import { isAuth } from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", isAuth, myProfile);
router.post("/update", isAuth, upload.single("profilePic"), updateProfile);
router.get("/logout", logout);

export default router;
