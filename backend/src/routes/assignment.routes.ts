
import { Router } from "express";
import {
  createAssignmentController,
  getAllAssignmentsController,
  getAssignmentByIdController,
  updateAssignmentController,
  deleteAssignmentController,
  updateAssignmentStatusController,
} from "../controllers/assignment.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// All assignment routes require authentication
router.use(authenticateToken);

// Only Manager can access assignment management APIs
router.use(authorizeRoles("MANAGER"));

router.get("/", getAllAssignmentsController);
router.get("/:id", getAssignmentByIdController);

router.post("/", createAssignmentController);
router.put("/:id", updateAssignmentController);
router.delete("/:id", deleteAssignmentController);

router.patch(
  "/:id/status",
  updateAssignmentStatusController
);

export default router;
