
import { CircleCheck } from "lucide-react";
import SectionCard from "./shared/SectionCard";
import FileRow from "./shared/FileRow";
import type { DocumentFile } from "../types/studentDashboard.types";

interface Props {
  files: DocumentFile[];
}

export default function AnswerDocuments({ files }: Props) {
  return (
    <SectionCard
      title="Answer Documents"
      subtitle="Completed solutions and source calculations"
      icon={<CircleCheck size={20} />}
      action={
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
          {files.length} Files
        </span>
      }
    >
      <div className="space-y-3">
        {files.map((file) => (
          <FileRow key={file.id} file={file} />
        ))}
      </div>
    </SectionCard>
  );
}
