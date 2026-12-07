
import { Router } from "express";
import {
  login,
  clientLoginController,
  forgotPasswordController,
  resetPasswordController,
} from "../controllers/auth.controller";

const router = Router();

// Manager login
router.post("/login", login);

// Client access-code login
router.post("/client-login", clientLoginController);

// Manager password reset
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
