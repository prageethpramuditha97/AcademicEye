
import { useMemo, useState } from "react";

import ManagerHeader from "./components/ManagerHeader";
import MonthlyFilter from "./components/MonthlyFilter";
import FinancialSummary from "./components/FinancialSummary";
import AssignmentManagement from "./components/AssignmentManagement";

import {
  assignments,
  monthlySummary,
} from "./data/managerDashboardData";

export default function ManagerDashboard() {
  const [activeMonth, setActiveMonth] = useState("2026-10");

  const monthlyAssignments = useMemo(
    () =>
      assignments.filter((item) =>
        item.createdAt.startsWith(activeMonth)
      ),
    [activeMonth]
  );

  // Demo summary only. Replace with monthly API response.
  const summary = monthlySummary;

  return (
    <div className="min-h-screen bg-[#F6F7FA]">
      <ManagerHeader />

      <main className="mx-auto max-w-[1600px] space-y-6 px-5 py-8 sm:px-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Assignments & Financial Ledger
        </h1>

        <MonthlyFilter
          onApply={setActiveMonth}
          onReset={() => setActiveMonth("2026-10")}
        />

        <FinancialSummary summary={summary} />

        <AssignmentManagement assignments={monthlyAssignments} />
      </main>
    </div>
  );
}
