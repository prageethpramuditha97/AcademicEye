
import { useState } from "react";
import { CalendarDays, Filter } from "lucide-react";

interface Props {
  onApply: (month: string) => void;
  onReset: () => void;
}

export default function MonthlyFilter({ onApply, onReset }: Props) {
  const [selectedMonth, setSelectedMonth] = useState("2026-10");

  return (
    <section className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div>
        <label className="mb-2 block text-xs font-semibold text-gray-600">
          Select Billing Month & Year
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
            <CalendarDays size={16} className="text-gray-500" />
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent text-sm outline-none"
            />
          </div>

          <button
            onClick={() => onApply(selectedMonth)}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-700"
          >
            <Filter size={14} />
            Apply Filter
          </button>

          <button
            onClick={() => {
              setSelectedMonth("2026-10");
              onReset();
            }}
            className="px-3 py-2 text-xs font-semibold text-gray-500 hover:text-black"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
        ● Showing data for selected month
      </div>
    </section>
  );
}
