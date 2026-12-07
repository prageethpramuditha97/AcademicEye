
import { Router } from "express";
import {
  getMonthlyDashboardSummaryController,
} from "../controllers/dashboard.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// Authentication required
router.use(authenticateToken);

// Only Manager can access financial dashboard data
router.use(authorizeRoles("MANAGER"));

router.get("/summary", getMonthlyDashboardSummaryController);

export default router;
