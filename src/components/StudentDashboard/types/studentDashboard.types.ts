
export interface DocumentFile {
  id: string;
  name: string;
  type: "PDF" | "DOCX" | "XLSX" | "ZIP";
  size: string;
  detail?: string;
  primary?: boolean;
  downloadUrl?: string;
}

export interface PaymentRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Pending";
  receiptUrl?: string;
}

export interface StudentDashboardData {
  assignmentId: string;
  assignmentStatus: string;
  assignmentFiles: DocumentFile[];
  answerFiles: DocumentFile[];
  turnitinFiles: DocumentFile[];
  specialNotes: string[];
  totalAmount: number;
  advancePaid: number;
  balancePayment: number;
  paymentStatus: string;
  paymentHistory: PaymentRecord[];
}
