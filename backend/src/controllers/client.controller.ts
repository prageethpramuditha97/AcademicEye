
import { Request, Response } from "express";
import { generateClientAccessCode } from "../services/client.service";

export const generateClientAccessCodeController = async (
  req: Request,
  res: Response
) => {
  try {
    const { clientId } = req.body;

    if (typeof clientId !== "string" || !clientId.trim()) {
      return res.status(400).json({
        success: false,
        message: "Client ID is required",
      });
    }

    const result = await generateClientAccessCode(clientId);

    return res.status(201).json({
      success: true,
      message: "Client access code generated successfully",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "";

    return res.status(message === "Client not found" ? 404 : 500).json({
      success: false,
      message: message || "Failed to generate access code",
    });
  }
};
