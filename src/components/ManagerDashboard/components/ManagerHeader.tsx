
import { useState } from "react";
import { CalendarDays, Clock, ChevronDown, LogOut } from "lucide-react";

export default function ManagerHeader() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="relative z-30 border-b border-gray-200 bg-white">
      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8">
        <img
          src="/images/academic-eye-logo.png"
          alt="AcademicEYE"
          className="h-12 w-auto object-contain"
        />

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 rounded-full border border-gray-200 px-4 py-2 text-xs text-gray-600 md:flex">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} />
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8A6100] text-xs font-bold text-white">
                MV
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-bold">Marcus Vance</span>
                <span className="block text-[11px] text-gray-500">
                  Operations Lead
                </span>
              </span>
              <ChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border bg-white p-2 shadow-lg">
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    // Connect to your logout handler here.
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
