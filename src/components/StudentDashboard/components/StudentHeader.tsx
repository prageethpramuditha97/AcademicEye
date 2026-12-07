
import { UserRound } from "lucide-react";

export default function StudentHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-[90px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="/">
          <img
            src="/images/academic-eye-logo.png"
            alt="AcademicEYE"
            className="h-12 w-auto max-w-[170px] object-contain"
          />
        </a>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold">Student Portal</p>
            <p className="text-[11px] text-gray-500">
              ID: #AE-2026-94
            </p>
          </div>

          <button
            type="button"
            aria-label="Student profile"
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-slate-50"
          >
            <UserRound size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
