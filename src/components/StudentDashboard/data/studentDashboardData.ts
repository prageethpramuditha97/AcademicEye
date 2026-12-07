
import type { StudentDashboardData } from "../types/studentDashboard.types";

export const studentDashboardData: StudentDashboardData = {
  assignmentId: "AE-2026-94",
  assignmentStatus: "In Progress",

  assignmentFiles: [
    {
      id: "a1",
      name: "Assignment_Brief_Guidelines.pdf",
      type: "PDF",
      size: "2.4 MB",
    },
    {
      id: "a2",
      name: "Research_Dataset_Workbook.xlsx",
      type: "XLSX",
      size: "5.8 MB",
    },
    {
      id: "a3",
      name: "Marking_Rubric_Template.docx",
      type: "DOCX",
      size: "820 KB",
    },
  ],

  answerFiles: [
    {
      id: "b1",
      name: "Final_Assignment_Solution.pdf",
      type: "PDF",
      size: "3.2 MB",
      detail: "Ready for review",
      primary: true,
    },
    {
      id: "b2",
      name: "Supporting_Analysis_Files.zip",
      type: "ZIP",
      size: "14.5 MB",
    },
  ],

  turnitinFiles: [
    {
      id: "t1",
      name: "Turnitin_Similarity_Report.pdf",
      type: "PDF",
      size: "PDF",
      detail: "Official Similarity Report",
    },
    {
      id: "t2",
      name: "Turnitin_AI_Writing_Report.pdf",
      type: "PDF",
      size: "PDF",
      detail: "AI Authenticity Assessment",
    },
  ],

  specialNotes: [
    "Please review the attached assignment brief and dataset before submitting your final draft.",
    "Ensure all sections follow the formatting guidelines outlined in the rubric document and include the required appendix tables.",
  ],

  totalAmount: 1200,
  advancePaid: 600,
  balancePayment: 600,
  paymentStatus: "Partially Paid",

  paymentHistory: [
    {
      id: "p1",
      date: "Sep 29, 2026",
      description: "Initial 50% Advance Payment",
      amount: 600,
      status: "Paid",
    },
    {
      id: "p2",
      date: "Oct 20, 2026",
      description: "Final 50% Balance Payment",
      amount: 600,
      status: "Pending",
    },
  ],
};
