
import { Request, Response } from "express";
import { getMonthlyDashboardSummary } from "../services/dashboard.service";

export const getMonthlyDashboardSummaryController = async (
  req: Request,
  res: Response
) => {
  try {
    const month = req.query.month;

    if (
      typeof month !== "string" ||
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid month in YYYY-MM format",
      });
    }

    const summary = await getMonthlyDashboardSummary(month);

    return res.status(200).json({
      success: true,
      month,
      data: summary,
    });
  } catch (error) {
    console.error("Dashboard summary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve dashboard summary",
    });
  }
};
