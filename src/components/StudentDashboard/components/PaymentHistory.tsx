
import { History, FileDown } from "lucide-react";
import type { PaymentRecord } from "../types/studentDashboard.types";

interface Props {
  payments: PaymentRecord[];
}

export default function PaymentHistory({ payments }: Props) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border bg-gray-50">
          <History size={20} />
        </div>

        <div>
          <h2 className="text-lg font-bold">Payment History</h2>
          <p className="text-xs text-gray-500">
            Detailed milestone transactions and billing receipts
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-xs">
          <thead className="bg-gray-50 text-[10px] uppercase text-gray-500">
            <tr>
              <th className="p-4">Payment Date</th>
              <th className="p-4">Payment Description</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-gray-100">
                <td className="p-4 font-semibold">{payment.date}</td>
                <td className="p-4">{payment.description}</td>
                <td className="p-4 font-bold">
                  ${payment.amount.toFixed(2)}
                </td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 font-semibold ${
                    payment.status === "Paid"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-800"
                  }`}>
                    {payment.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {payment.receiptUrl ? (
                    <a
                      href={payment.receiptUrl}
                      download
                      className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 font-semibold hover:bg-gray-50"
                    >
                      <FileDown size={13} />
                      Download Receipt
                    </a>
                  ) : (
                    <span className="italic text-gray-400">
                      Receipt upon payment
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
