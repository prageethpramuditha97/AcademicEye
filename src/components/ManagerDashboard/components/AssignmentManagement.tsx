
import { useEffect, useState } from "react";
import { PlusCircle, Pencil, Trash2, X } from "lucide-react";

import StatusDropdown from "./StatusDropdown";

import CreateAssignmentModal, {
  type NewAssignmentData,
} from "./CreateAssignmentModal";

import type {
  Assignment,
  AssignmentStatus,
} from "../types/managerDashboard.types";

interface Props {
  assignments: Assignment[];
}

// Edit modal form data
interface EditAssignmentData {
  description: string;
  category: string;
  clientName: string;
  clientEmail: string;
  writerName: string;
  writerSpeciality: string;
  totalAmount: number;
  advance: number;
  profit: number;
}

// Edit Assignment Modal
function EditAssignmentModal({
  assignment,
  onClose,
  onSave,
}: {
  assignment: Assignment;
  onClose: () => void;
  onSave: (data: EditAssignmentData) => void;
}) {
  const [form, setForm] = useState<EditAssignmentData>({
    description: assignment.description,
    category: assignment.category,
    clientName: assignment.clientName,
    clientEmail: assignment.clientEmail,
    writerName: assignment.writerName,
    writerSpeciality: assignment.writerSpeciality,
    totalAmount: assignment.totalAmount,
    advance: assignment.advance,
    profit: assignment.profit,
  });

  const [error, setError] = useState("");

  const handleChange = (
    field: keyof EditAssignmentData,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]:
        field === "totalAmount" ||
        field === "advance" ||
        field === "profit"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.description.trim() ||
      !form.category.trim() ||
      !form.clientName.trim() ||
      !form.clientEmail.trim() ||
      !form.writerName.trim() ||
      !form.writerSpeciality.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      form.totalAmount <= 0 ||
      form.advance < 0 ||
      form.advance > form.totalAmount
    ) {
      setError("Please check the payment amounts.");
      return;
    }

    if (!Number.isFinite(form.profit)) {
      setError("Please enter a valid profit amount.");
      return;
    }

    onSave(form);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100";

  const labelClass = "text-xs font-semibold text-gray-700";

  return (
    <div className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Edit Assignment
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Assignment ID: {assignment.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          <section>
            <h3 className="mb-4 text-sm font-bold">
              Assignment Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Description *
                </label>
                <input
                  className={inputClass}
                  value={form.description}
                  onChange={(e) =>
                    handleChange("description", e.target.value)
                  }
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Category / Additional Details *
                </label>
                <input
                  className={inputClass}
                  value={form.category}
                  onChange={(e) =>
                    handleChange("category", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          <section className="border-t pt-5">
            <h3 className="mb-4 text-sm font-bold">
              Client Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Client Name *
                </label>
                <input
                  className={inputClass}
                  value={form.clientName}
                  onChange={(e) =>
                    handleChange("clientName", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Client Email *
                </label>
                <input
                  type="email"
                  className={inputClass}
                  value={form.clientEmail}
                  onChange={(e) =>
                    handleChange("clientEmail", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          <section className="border-t pt-5">
            <h3 className="mb-4 text-sm font-bold">
              Writer Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Writer Name *
                </label>
                <input
                  className={inputClass}
                  value={form.writerName}
                  onChange={(e) =>
                    handleChange("writerName", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Specialization *
                </label>
                <input
                  className={inputClass}
                  value={form.writerSpeciality}
                  onChange={(e) =>
                    handleChange("writerSpeciality", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          <section className="border-t pt-5">
            <h3 className="mb-4 text-sm font-bold">
              Financial Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>
                  Total Amount ($)
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className={inputClass}
                  value={form.totalAmount}
                  onChange={(e) =>
                    handleChange("totalAmount", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Advance ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={inputClass}
                  value={form.advance}
                  onChange={(e) =>
                    handleChange("advance", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Profit ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  className={inputClass}
                  value={form.profit}
                  onChange={(e) =>
                    handleChange("profit", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-xs text-gray-500">
                Pending Balance
              </p>
              <p className="mt-1 font-bold text-amber-600">
                ${(form.totalAmount - form.advance).toFixed(2)}
              </p>
            </div>
          </section>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-3 text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#FFB800] px-6 py-3 text-sm font-bold text-black hover:bg-amber-400"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

// Delete Confirmation Modal
function DeleteAssignmentModal({
  assignment,
  onClose,
  onConfirm,
}: {
  assignment: Assignment;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 size={22} />
        </div>

        <h2 className="text-lg font-bold text-gray-900">
          Delete Assignment?
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Are you sure you want to delete assignment{" "}
          <strong className="text-gray-800">
            #{assignment.id}
          </strong>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-5 py-2.5 text-sm font-semibold hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
          >
            Delete Assignment
          </button>
        </div>

      </div>
    </div>
  );
}

// Status colors
const statusColors: Record<AssignmentStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Refunded: "bg-red-50 text-red-700 border-red-200",
  Success: "bg-blue-50 text-blue-700 border-blue-200",
};

// Main Assignment Management Component
export default function AssignmentManagement({
  assignments: initial,
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingAssignment, setEditingAssignment] =
    useState<Assignment | null>(null);

  const [deletingAssignment, setDeletingAssignment] =
    useState<Assignment | null>(null);

  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const pageSize = 7;

  useEffect(() => {
    setRows(initial);
    setPage(1);
  }, [initial]);

  // Update assignment status
  const updateStatus = (
    id: string,
    status: AssignmentStatus
  ) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, status } : row
      )
    );
  };

  // Create assignment
  const createAssignment = (data: NewAssignmentData) => {
    const now = new Date();

    const newAssignment: Assignment = {
      id: `AE-${now.getFullYear()}-${Date.now().toString().slice(-4)}`,
      description: data.description,
      category: `${data.category} • ${data.wordCount.toLocaleString()} words • Due ${new Date(`${data.dueDate}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
      })}`,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      clientInitials: data.clientName
        .trim()
        .split(/\s+/)
        .map((name) => name[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      writerName: data.writerName,
      writerSpeciality: data.writerSpeciality,
      totalAmount: data.totalAmount,
      advance: data.advance,
      pending: data.totalAmount - data.advance,
      profit: data.totalAmount - data.writerPayment,
      status: "Pending",
      createdAt: now.toISOString(),
    };

    setRows((current) => [newAssignment, ...current]);
    setFilter("All");
    setPage(1);
    setIsModalOpen(false);
  };

  // Edit assignment
  const saveEditedAssignment = (data: EditAssignmentData) => {
    if (!editingAssignment) return;

    setRows((current) =>
      current.map((row) =>
        row.id === editingAssignment.id
          ? {
              ...row,
              ...data,
              clientInitials: data.clientName
                .trim()
                .split(/\s+/)
                .map((name) => name[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
              pending: data.totalAmount - data.advance,
            }
          : row
      )
    );

    setEditingAssignment(null);
  };

  // Delete assignment
  const deleteAssignment = () => {
    if (!deletingAssignment) return;

    setRows((current) =>
      current.filter(
        (row) => row.id !== deletingAssignment.id
      )
    );

    setDeletingAssignment(null);
  };

  // Filter assignments
  const filtered = rows.filter(
    (row) => filter === "All" || row.status === filter
  );

  const pageCount = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const visible = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const money = (amount: number) =>
    `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
    })}`;

  return (
    <section className="space-y-5">

      {/* Section Header */}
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

          {/* Status Filter */}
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

          {/* Create Assignment */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-[#FFB800] px-5 py-3 text-xs font-bold text-black hover:bg-amber-400"
          >
            <PlusCircle size={16} />
            Create Assignment
          </button>

        </div>
      </div>

      {/* Assignment Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">

        <table className="w-full min-w-[1350px] text-left">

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
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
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
                  <p className="font-bold text-gray-900">
                    {row.description}
                  </p>
                  <p className="mt-1 text-gray-500">
                    {row.category}
                  </p>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-amber-50 font-bold text-amber-800">
                      {row.clientInitials}
                    </span>

                    <div>
                      <p className="font-semibold">
                        {row.clientName}
                      </p>
                      <p className="text-gray-500">
                        {row.clientEmail}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <p className="font-semibold">
                    {row.writerName}
                  </p>
                  <p className="text-gray-500">
                    {row.writerSpeciality}
                  </p>
                </td>

                <td className="p-4 font-semibold">
                  {money(row.totalAmount)}
                </td>

                <td className="p-4 text-gray-600">
                  {money(row.advance)}
                </td>

                <td className="p-4 font-semibold text-amber-600">
                  {money(row.pending)}
                </td>

                <td className="p-4 font-bold text-emerald-600">
                  {money(row.profit)}
                </td>

                {/* Status */}
                <td className="p-4">
                  <div className="flex flex-col items-start gap-2">
                    <span
                      className={`rounded-full border px-2 py-1 text-[10px] font-bold ${statusColors[row.status]}`}
                    >
                      {row.status}
                    </span>

                    <StatusDropdown
                      status={row.status}
                      onChange={(status) =>
                        updateStatus(row.id, status)
                      }
                    />
                  </div>
                </td>

                {/* Edit and Delete Actions */}
                <td className="p-4">
                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={() => setEditingAssignment(row)}
                      title="Edit Assignment"
                      aria-label="Edit Assignment"
                      className="rounded-lg border border-blue-200 p-2 text-blue-600 transition hover:bg-blue-50"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeletingAssignment(row)}
                      title="Delete Assignment"
                      aria-label="Delete Assignment"
                      className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </td>

              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td
                  colSpan={10}
                  className="p-8 text-center text-gray-500"
                >
                  No assignments found for this status.
                </td>
              </tr>
            )}

          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-4">

          <p className="text-xs text-gray-500">
            Showing{" "}
            {filtered.length === 0
              ? 0
              : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filtered.length)}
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

      {/* Create Modal */}
      {isModalOpen && (
        <CreateAssignmentModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={createAssignment}
        />
      )}

      {/* Edit Modal */}
      {editingAssignment && (
        <EditAssignmentModal
          assignment={editingAssignment}
          onClose={() => setEditingAssignment(null)}
          onSave={saveEditedAssignment}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingAssignment && (
        <DeleteAssignmentModal
          assignment={deletingAssignment}
          onClose={() => setDeletingAssignment(null)}
          onConfirm={deleteAssignment}
        />
      )}

    </section>
  );
}
