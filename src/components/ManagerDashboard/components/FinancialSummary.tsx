
import {
  ClipboardList,
  Banknote,
  Wallet,
  TrendingUp,
  Hourglass,
  BadgeCheck,
} from "lucide-react";

import type { MonthlySummary } from "../types/managerDashboard.types";

type CardConfig = {
  key: keyof MonthlySummary;
  label: string;
  description: string;
  icon: typeof ClipboardList;
  color?: "green" | "orange";
};

const cards: CardConfig[] = [
  {
    key: "assignments",
    label: "ASSIGNMENTS",
    description: "Assignments Created",
    icon: ClipboardList,
  },
  {
    key: "totalInvoiced",
    label: "TOTAL INVOICED",
    description: "Client Invoiced Gross",
    icon: Banknote,
  },
  {
    key: "writersPay",
    label: "WRITERS PAY",
    description: "Academic Allocation",
    icon: Wallet,
  },
  {
    key: "netProfit",
    label: "NET PROFIT",
    description: "Operational Margin",
    icon: TrendingUp,
    color: "green",
  },
  {
    key: "pendingBalance",
    label: "PENDING BAL.",
    description: "Awaiting Settlement",
    icon: Hourglass,
    color: "orange",
  },
  {
    key: "clearedFunds",
    label: "CLEARED FUNDS",
    description: "Settled & Verified",
    icon: BadgeCheck,
    color: "green",
  },
];

interface Props {
  summary: MonthlySummary;
}

export default function FinancialSummary({ summary }: Props) {
  const money = (value: number) =>
    `$${value.toLocaleString("en-US")}`;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon;
        const value = summary[card.key];
        const isMoney = card.key !== "assignments";

        const color =
          card.color === "green"
            ? "text-emerald-600"
            : card.color === "orange"
            ? "text-amber-600"
            : "text-gray-900";

        const borderColor =
          card.color === "green"
            ? "border-emerald-200"
            : card.color === "orange"
            ? "border-amber-200"
            : "border-gray-200";

        return (
          <div
            key={card.key}
            className={`rounded-2xl border bg-white p-4 shadow-sm ${borderColor}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p
                className={`text-[11px] font-bold tracking-wide ${color}`}
              >
                {card.label}
              </p>

              <span className="rounded-lg bg-gray-100 p-2 text-gray-700">
                <Icon size={17} />
              </span>
            </div>

            <p className={`mt-4 text-2xl font-bold tracking-tight ${color}`}>
              {isMoney ? money(value) : value}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
