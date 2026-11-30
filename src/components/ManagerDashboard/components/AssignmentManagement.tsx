
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import StatusDropdown from "./StatusDropdown";
import type {
  Assignment,
  AssignmentStatus,
} from "../types/managerDashboard.types";

interface Props {
  assignments: Assignment[];
}

const statusColors: Record<AssignmentStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Refunded: "bg-red-50 text-red-700 border-red-200",
  Success: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function AssignmentManagement({ assignments: initial }: Props) {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 7;

  const updateStatus = (id: string, status: AssignmentStatus) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, status } : row
      )
    );
  };

  const filtered = rows.filter(
    (row) => filter === "All" || row.status === filter
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const money = (amount: number) =>
    `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">
              Assignment Management
            </h2>
            <span className="rounded-full bg-gray-200 px-3 py-1 text-[11px] font-bold">
              {rows.length} Total
            </span>
          </div>
          <p className="mt-1 max-w-md text-sm text-gray-500">
            Monitor orders, allocate specialist resources, track pending invoices, and review deliverables.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-3 text-xs font-semibold"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Refunded">Refunded</option>
            <option value="Success">Success</option>
          </select>

          <button
            type="button"
            onClick={() => {
              // Connect to the Create Assignment page or modal.
            }}
            className="flex items-center gap-2 rounded-lg bg-[#FFB800] px-5 py-3 text-xs font-bold text-black hover:bg-amber-400"
          >
            <PlusCircle size={16} />
            Create Assignment
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full min-w-[1200px] text-left">
          <thead className="bg-gray-100 text-[10px] font-bold uppercase tracking-wide text-gray-600">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Assignment Description</th>
              <th className="p-4">Client Details</th>
              <th className="p-4">Writer Specialist</th>
              <th className="p-4">Total Amt</th>
              <th className="p-4">Advance</th>
              <th className="p-4">Pending</th>
              <th className="p-4">Profit</th>
              <th className="p-4">Status / Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-xs">
            {visible.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <span className="rounded bg-gray-100 px-2 py-1 font-mono font-bold">
                    #{row.id}
                  </span>
                </td>

                <td className="max-w-[230px] p-4">
                  <p className="font-bold text-gray-900">{row.description}</p>
                  <p className="mt-1 text-gray-500">{row.category}</p>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-amber-50 font-bold text-amber-800">
                      {row.clientInitials}
                    </span>
                    <div>
                      <p className="font-semibold">{row.clientName}</p>
                      <p className="text-gray-500">{row.clientEmail}</p>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <p className="font-semibold">{row.writerName}</p>
                  <p className="text-gray-500">{row.writerSpeciality}</p>
                </td>

                <td className="p-4 font-semibold">{money(row.totalAmount)}</td>
                <td className="p-4 text-gray-600">{money(row.advance)}</td>
                <td className="p-4 font-semibold text-amber-600">{money(row.pending)}</td>
                <td className="p-4 font-bold text-emerald-600">{money(row.profit)}</td>

                <td className="p-4">
                  <div className="flex flex-col items-start gap-2">
                    <span className={`rounded-full border px-2 py-1 text-[10px] font-bold ${statusColors[row.status]}`}>
                      {row.status}
                    </span>
                    <StatusDropdown
                      status={row.status}
                      onChange={(status) => updateStatus(row.id, status)}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td colSpan={9} className="p-8 text-center text-gray-500">
                  No assignments found for this status.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-4">
          <p className="text-xs text-gray-500">
            Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to {Math.min(page * pageSize, filtered.length)}
            {" "}of {filtered.length} assignments
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border px-3 py-2 text-xs disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-2 text-xs font-bold">
              {page} / {pageCount}
            </span>

            <button
              disabled={page >= pageCount}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border px-3 py-2 text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
