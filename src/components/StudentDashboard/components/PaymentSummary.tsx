import {
  Wallet,
  CalendarDays,
  Clock3,
  LockKeyhole,
} from "lucide-react";

interface Props {
  totalAmount: number;
  advancePaid: number;
  balancePayment: number;
  paymentStatus: string;
}

export default function PaymentSummary({
  totalAmount,
  advancePaid,
  balancePayment,
  paymentStatus,
}: Props) {
  const formatMoney = (amount: number) =>
    `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
    })}`;

  const paidPercentage =
    totalAmount > 0
      ? Math.min(100, (advancePaid / totalAmount) * 100)
      : 0;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
          <Wallet size={20} />
        </div>

        <div>
          <h2 className="text-lg font-bold">Payment Summary</h2>
          <p className="text-xs text-gray-500">
            Overview of order total and payment status
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase text-gray-500">
            Total Amount
          </p>
          <p className="mt-2 text-3xl font-bold">
            {formatMoney(totalAmount)}
          </p>
        </div>

        <div className="rounded-xl border bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase text-gray-500">
            Advance Paid
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {formatMoney(advancePaid)}
          </p>
          <button
            type="button"
            disabled={advancePaid > 0}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFB800] px-3 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LockKeyhole size={13} />
            {advancePaid > 0 ? "Advance Paid" : "Pay Advance"}
          </button>
        </div>

        <div className="rounded-xl border border-[#FFB800] bg-[#FFF9E9] p-4">
          <p className="text-[11px] font-bold uppercase text-amber-900">
            Balance Payment
          </p>
          <p className="mt-2 text-3xl font-bold">
            {formatMoney(balancePayment)}
          </p>
          <button
            type="button"
            disabled={balancePayment <= 0}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFB800] px-3 py-2 text-xs font-bold text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LockKeyhole size={13} />
            Pay Balance
          </button>
        </div>

        <div className="rounded-xl border bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase text-gray-500">
            Payment Status
          </p>

          <p className="mt-3 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
            {paymentStatus}
          </p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-[#FFB800]"
              style={{ width: `${paidPercentage}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {Math.round(paidPercentage)}% paid
          </p>
        </div>

      </div>
    </section>
  );
}
