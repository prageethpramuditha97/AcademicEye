import { Router } from "express";
import {
  createAssignmentController,
  getAllAssignmentsController,
 getAssignmentByIdController,
 updateAssignmentController,
 deleteAssignmentController,
 updateAssignmentStatusController
} from "../controllers/assignment.controller";

const router = Router();

router.post("/", createAssignmentController);
router.get("/", getAllAssignmentsController);
router.get("/:id", getAssignmentByIdController);
router.put("/:id", updateAssignmentController);
router.delete("/:id", deleteAssignmentController);
router.patch("/:id/status", updateAssignmentStatusController);

export default router;
