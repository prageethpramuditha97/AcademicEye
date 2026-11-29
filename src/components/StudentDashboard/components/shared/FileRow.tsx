
import {
  FileText,
  FileSpreadsheet,
  FileArchive,
  Download,
} from "lucide-react";

import type { DocumentFile } from "../../types/studentDashboard.types";

interface FileRowProps {
  file: DocumentFile;
}

export default function FileRow({ file }: FileRowProps) {
  const icons = {
    PDF: <FileText className="text-red-500" />,
    DOCX: <FileText className="text-blue-500" />,
    XLSX: <FileSpreadsheet className="text-emerald-600" />,
    ZIP: <FileArchive className="text-purple-600" />,
  };

  return (
    <div className={`flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between ${
      file.primary
        ? "border-[#FFD77A] bg-[#FFFCF5]"
        : "border-gray-200 bg-gray-50"
    }`}>
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
          {icons[file.type]}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">
            {file.name}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            {file.type} • {file.size}
            {file.detail && ` • ${file.detail}`}
          </p>
        </div>
      </div>

      <a
        href={file.downloadUrl || "#"}
        download
        aria-label={`Download ${file.name}`}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#FFB800]"
      >
        <Download size={14} />
        Download
      </a>
    </div>
  );
}
