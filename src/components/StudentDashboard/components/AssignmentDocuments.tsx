
import { FolderOpen, Download } from "lucide-react";
import SectionCard from "./shared/SectionCard";
import FileRow from "./shared/FileRow";
import type { DocumentFile } from "../types/studentDashboard.types";

interface Props {
  files: DocumentFile[];
}

export default function AssignmentDocuments({ files }: Props) {
  return (
    <SectionCard
      title="Assignment Documents"
      subtitle="Briefs, data sheets, and project rubrics"
      icon={<FolderOpen size={20} />}
      action={
        <button className="flex items-center gap-1.5 text-xs font-semibold">
          <Download size={14} />
          Download All
        </button>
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
