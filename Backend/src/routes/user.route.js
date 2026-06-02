import express from "express";
import {
  registerUser,
  loginUser,
  verifyEmail,
  resendOtp,
  refreshAccessToken,
  logout,
  logoutAll,
} from "../controllers/user.controller.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email", verifyEmail);
router.post("/resend-otp", resendOtp);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logout);
router.post("/logout-all", logoutAll);

export default router;
