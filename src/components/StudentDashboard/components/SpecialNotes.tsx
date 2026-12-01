
import { MessageSquareText } from "lucide-react";

interface Props {
  notes: string[];
}

export default function SpecialNotes({ notes }: Props) {
  return (
    <section className="rounded-2xl border border-[#FFDB83] bg-[#FFF8E8] p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3 border-b border-[#F5DFAF] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0C8] text-amber-800">
          <MessageSquareText size={19} />
        </div>

        <h2 className="text-base font-bold text-amber-900">
          Special Notes
        </h2>
      </div>

      <div className="space-y-3 text-sm leading-6 text-amber-900/85">
        {notes.map((note, index) => (
          <p key={index}>{note}</p>
        ))}
      </div>
    </section>
  );
}
