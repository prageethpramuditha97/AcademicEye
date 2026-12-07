
import prisma from "../config/prisma";

export const getMonthlyDashboardSummary = async (month: string) => {
  const [year, monthNumber] = month.split("-").map(Number);

  const startDate = new Date(Date.UTC(year, monthNumber - 1, 1));
  const endDate = new Date(Date.UTC(year, monthNumber, 1));

  const assignments = await prisma.assignment.findMany({
    where: {
      createdAt: {
        gte: startDate,
        lt: endDate,
      },
    },
    select: {
      totalAmount: true,
      advance: true,
      writerPayment: true,
    },
  });

  const summary = assignments.reduce(
    (result, assignment) => {
      const totalAmount = Number(assignment.totalAmount);
      const advance = Number(assignment.advance);
      const writerPayment = Number(assignment.writerPayment);

      result.totalInvoiced += totalAmount;
      result.writersPay += writerPayment;
      result.pendingBalance += totalAmount - advance;

      return result;
    },
    {
      totalInvoiced: 0,
      writersPay: 0,
      pendingBalance: 0,
    }
  );

  const netProfit =
    summary.totalInvoiced - summary.writersPay;

  const clearedFunds =
    summary.totalInvoiced - summary.pendingBalance;

  return {
    assignments: assignments.length,
    totalInvoiced: summary.totalInvoiced,
    writersPay: summary.writersPay,
    netProfit,
    pendingBalance: summary.pendingBalance,
    clearedFunds,
  };
};
