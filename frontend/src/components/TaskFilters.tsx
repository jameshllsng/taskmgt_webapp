import type { TaskStatusFilter } from "../types";

type TaskFiltersProps = {
  value: TaskStatusFilter;
  onChange: (nextValue: TaskStatusFilter) => void;
};

const filters: Array<{ label: string; value: TaskStatusFilter }> = [
  { label: "All", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
];

export const TaskFilters = ({ value, onChange }: TaskFiltersProps) => {
  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          onClick={() => onChange(filter.value)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition ${
            value === filter.value
              ? "bg-indigo-600 text-white"
              : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};
