
import { ShieldCheck } from "lucide-react";
import SectionCard from "./shared/SectionCard";
import FileRow from "./shared/FileRow";
import type { DocumentFile } from "../types/studentDashboard.types";

interface Props {
  files: DocumentFile[];
}

export default function TurnitinReports({ files }: Props) {
  return (
    <SectionCard
      title="Turnitin Reports"
      subtitle="Official academic integrity verification"
      icon={<ShieldCheck size={20} />}
      action={
        <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold">
          {files.length} Reports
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
