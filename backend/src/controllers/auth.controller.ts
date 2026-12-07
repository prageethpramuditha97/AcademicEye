
import { Request, Response } from "express";
import {
  staffLogin,
  clientLogin,
} from "../services/auth.service";
import { validateStaffLogin } from "../validators/auth.validator";
import { forgotPassword, resetPassword } from "../services/auth.service";


export const login = async (req: Request, res: Response) => {
  try {
    const loginData = validateStaffLogin(req.body);

    const result = await staffLogin(loginData);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Login failed";

    const statusCode =
      message === "Invalid username/email or password"
        ? 401
        : 400;

    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
};


export const forgotPasswordController = async (
  req: Request,
  res: Response
) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const result = await forgotPassword(email);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process password reset request",
    });
  }
};


export const resetPasswordController = async (
  req: Request,
  res: Response
) => {
  try {
    const { token, newPassword } = req.body;

    if (
      typeof token !== "string" ||
      typeof newPassword !== "string" ||
      !token.trim() ||
      newPassword.length < 10 ||
      newPassword.length > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid token and password of 12–72 characters are required",
      });
    }

    const result = await resetPassword(token, newPassword);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "";

    return res.status(400).json({
      success: false,
      message:
        message === "Invalid or expired reset token"
          ? message
          : "Unable to reset password",
    });
  }
};


export const clientLoginController = async (
  req: Request,
  res: Response
) => {
  try {
    const accessCode =
      typeof req.body.accessCode === "string"
        ? req.body.accessCode.trim()
        : "";

    if (!accessCode) {
      return res.status(400).json({
        success: false,
        message: "Access code is required",
      });
    }

    const result = await clientLogin(accessCode);

    return res.status(200).json({
      success: true,
      message: "Client login successful",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "";

    const statusCode =
      message === "Invalid or expired access code" ? 401 : 400;

    return res.status(statusCode).json({
      success: false,
      message:
        message === "Invalid or expired access code"
          ? message
          : "Client login failed",
    });
  }
};
