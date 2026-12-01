
import { Router } from "express";
import {
  getMonthlyDashboardSummaryController,
} from "../controllers/dashboard.controller";

const router = Router();

router.get("/summary", getMonthlyDashboardSummaryController);

export default router;
