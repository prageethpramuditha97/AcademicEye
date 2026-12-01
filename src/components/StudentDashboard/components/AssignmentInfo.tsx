
import { Copy } from "lucide-react";

interface Props {
  assignmentId: string;
  status: string;
}

export default function AssignmentInfo({
  assignmentId,
  status,
}: Props) {
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(assignmentId);
    } catch {
      console.error("Unable to copy assignment ID");
    }
  };

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[11px] font-bold uppercase text-gray-500">
          Assignment ID
        </span>

        <button
          onClick={copyId}
          className="flex items-center gap-2 rounded-lg border bg-gray-50 px-3 py-2 text-sm font-bold"
        >
          #{assignmentId}
          <Copy size={14} className="text-gray-400" />
        </button>

        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
          ● Active Assignment
        </span>
      </div>

      <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
        ● {status}
      </span>
    </section>
  );
}
