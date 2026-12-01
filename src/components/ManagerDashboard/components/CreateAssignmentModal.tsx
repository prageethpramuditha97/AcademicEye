
import { useState } from "react";
import { X } from "lucide-react";

export interface NewAssignmentData {
  description: string;
  category: string;
  wordCount: number;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  writerName: string;
  writerSpeciality: string;
  totalAmount: number;
  advance: number;
  writerPayment: number;
}

interface Props {
  onClose: () => void;
  onSubmit: (data: NewAssignmentData) => void;
}

const initialForm: NewAssignmentData = {
  description: "",
  category: "",
  wordCount: 0,
  dueDate: "",
  clientName: "",
  clientEmail: "",
  writerName: "",
  writerSpeciality: "",
  totalAmount: 0,
  advance: 0,
  writerPayment: 0,
};

export default function CreateAssignmentModal({
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<NewAssignmentData>(initialForm);
  const [error, setError] = useState("");

  const handleChange = (
    field: keyof NewAssignmentData,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]:
        field === "wordCount" ||
        field === "totalAmount" ||
        field === "advance" ||
        field === "writerPayment"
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
      !form.writerSpeciality.trim() ||
      !form.dueDate
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      form.totalAmount <= 0 ||
      form.advance < 0 ||
      form.writerPayment < 0 ||
      form.advance > form.totalAmount ||
      form.writerPayment > form.totalAmount
    ) {
      setError("Please check the assignment payment amounts.");
      return;
    }

    if (form.wordCount <= 0) {
      setError("Word count must be greater than zero.");
      return;
    }

    setError("");
    onSubmit(form);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100";

  const labelClass = "text-xs font-semibold text-gray-700";

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Create Assignment
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Enter assignment, client, writer and payment details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {/* Assignment details */}
          <section>
            <h3 className="mb-4 text-sm font-bold text-gray-900">
              Assignment Details
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Assignment Description *
                </label>
                <input
                  className={inputClass}
                  value={form.description}
                  onChange={(e) =>
                    handleChange("description", e.target.value)
                  }
                  placeholder="Enter assignment title"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Subject / Category *</label>
                <input
                  className={inputClass}
                  value={form.category}
                  onChange={(e) =>
                    handleChange("category", e.target.value)
                  }
                  placeholder="e.g. Economics"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Word Count *</label>
                <input
                  type="number"
                  min="1"
                  className={inputClass}
                  value={form.wordCount || ""}
                  onChange={(e) =>
                    handleChange("wordCount", e.target.value)
                  }
                  placeholder="e.g. 6500"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Due Date *</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.dueDate}
                  onChange={(e) =>
                    handleChange("dueDate", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </section>

          {/* Client details */}
          <section className="border-t border-gray-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-gray-900">
              Client Details
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Client Name *</label>
                <input
                  className={inputClass}
                  value={form.clientName}
                  onChange={(e) =>
                    handleChange("clientName", e.target.value)
                  }
                  placeholder="Enter client name"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Client Email *</label>
                <input
                  type="email"
                  className={inputClass}
                  value={form.clientEmail}
                  onChange={(e) =>
                    handleChange("clientEmail", e.target.value)
                  }
                  placeholder="client@example.com"
                  required
                />
              </div>
            </div>
          </section>

          {/* Writer details */}
          <section className="border-t border-gray-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-gray-900">
              Writer Specialist
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Writer Name *</label>
                <input
                  className={inputClass}
                  value={form.writerName}
                  onChange={(e) =>
                    handleChange("writerName", e.target.value)
                  }
                  placeholder="Enter writer name"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Specialization *</label>
                <input
                  className={inputClass}
                  value={form.writerSpeciality}
                  onChange={(e) =>
                    handleChange("writerSpeciality", e.target.value)
                  }
                  placeholder="e.g. Senior Economist"
                  required
                />
              </div>
            </div>
          </section>

          {/* Payment details */}
          <section className="border-t border-gray-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-gray-900">
              Financial Details
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Total Amount ($) *</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className={inputClass}
                  value={form.totalAmount || ""}
                  onChange={(e) =>
                    handleChange("totalAmount", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Advance ($) *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={inputClass}
                  value={form.advance || ""}
                  onChange={(e) =>
                    handleChange("advance", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Writer Payment ($) *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={inputClass}
                  value={form.writerPayment || ""}
                  onChange={(e) =>
                    handleChange("writerPayment", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4">
              <div>
                <p className="text-xs text-gray-500">Pending Balance</p>
                <p className="mt-1 font-bold text-amber-600">
                  ${(form.totalAmount - form.advance).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Estimated Profit</p>
                <p className="mt-1 font-bold text-emerald-600">
                  ${(form.totalAmount - form.writerPayment).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
          </section>

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#FFB800] px-6 py-3 text-sm font-bold text-black hover:bg-amber-400"
            >
              Create Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
