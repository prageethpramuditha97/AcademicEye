
export type AssignmentStatus =
  | "Pending"
  | "Completed"
  | "Refunded"
  | "Success";

export interface Assignment {
  id: string;
  description: string;
  category: string;
  clientName: string;
  clientEmail: string;
  clientInitials: string;
  writerName: string;
  writerSpeciality: string;
  totalAmount: number;
  advance: number;
  pending: number;
  profit: number;
  status: AssignmentStatus;
  createdAt: string;
}

export interface MonthlySummary {
  assignments: number;
  totalInvoiced: number;
  writersPay: number;
  netProfit: number;
  pendingBalance: number;
  clearedFunds: number;
}
