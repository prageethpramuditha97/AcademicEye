
import type { AssignmentStatus } from "../types/managerDashboard.types";

interface Props {
  status: AssignmentStatus;
  onChange: (status: AssignmentStatus) => void;
}

const statuses: AssignmentStatus[] = [
  "Pending",
  "Completed",
  "Refunded",
  "Success",
];

export default function StatusDropdown({ status, onChange }: Props) {
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as AssignmentStatus)}
      className="rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-amber-400"
    >
      {statuses.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}
