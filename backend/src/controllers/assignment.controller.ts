
import { Request, Response } from "express";
import {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  updateAssignmentStatus 
} from "../services/assignment.service";

export const createAssignmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const assignment = await createAssignment(req.body);

    return res.status(201).json({
      success: true,
      message: "Assignment created successfully",
      data: assignment,
    });
  } catch (error) {
    console.error("Create assignment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create assignment",
    });
  }
};


export const getAllAssignmentsController = async (
  req: Request,
  res: Response
) => {
  try {
    const assignments = await getAllAssignments();

    return res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    console.error("Get assignments error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve assignments",
    });
  }
};


export const getAssignmentByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
    return res.status(400).json({
        success: false,
        message: "Invalid assignment ID",
    });
    }

    const assignment = await getAssignmentById(id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    console.error("Get assignment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve assignment",
    });
  }
};



export const updateAssignmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment ID",
      });
    }

    const data = req.body;

    if (
      !data.description?.trim() ||
      !data.category?.trim() ||
      !data.clientName?.trim() ||
      !data.clientEmail?.trim() ||
      !data.writerName?.trim() ||
      !data.writerSpeciality?.trim() ||
      !data.dueDate ||
      !Number.isInteger(data.wordCount) ||
      data.wordCount <= 0 ||
      !Number.isFinite(data.totalAmount) ||
      !Number.isFinite(data.advance) ||
      !Number.isFinite(data.writerPayment) ||
      data.totalAmount <= 0 ||
      data.advance < 0 ||
      data.writerPayment < 0 ||
      data.advance > data.totalAmount ||
      data.writerPayment > data.totalAmount
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment data or payment amounts",
      });
    }

    const assignment = await updateAssignment(id, data);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Assignment updated successfully",
      data: assignment,
    });
  } catch (error) {
    console.error("Update assignment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update assignment",
    });
  }
};


export const deleteAssignmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment ID",
      });
    }

    const deletedAssignment = await deleteAssignment(id);

    if (!deletedAssignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Assignment deleted successfully",
    });
  } catch (error) {
    console.error("Delete assignment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete assignment",
    });
  }
};


import { AssignmentStatus } from "../generated/prisma/client";

const allowedStatuses: AssignmentStatus[] = [
  "Pending",
  "Completed",
  "Refunded",
  "Success",
];

export const updateAssignmentStatusController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment ID",
      });
    }

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment status",
        allowedStatuses,
      });
    }

    const assignment = await updateAssignmentStatus(id, status);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Assignment status updated successfully",
      data: assignment,
    });
  } catch (error) {
    console.error("Update assignment status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update assignment status",
    });
  }
};
