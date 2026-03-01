import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (task: Task) => Promise<void>;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => Promise<void>;
  busyTaskId: number | null;
};

export const TaskItem = ({ task, onToggle, onEdit, onDelete, busyTaskId }: TaskItemProps) => {
  const isBusy = busyTaskId === task.id;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h3
            className={`text-lg font-semibold ${
              task.completed ? "text-slate-500 line-through" : "text-slate-900"
            }`}
          >
            {task.title}
          </h3>
          {task.description && <p className="text-sm text-slate-600">{task.description}</p>}
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            task.completed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onToggle(task)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {task.completed ? "Mark Pending" : "Mark Complete"}
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onEdit(task)}
          className="rounded-lg border border-indigo-300 px-3 py-1.5 text-sm text-indigo-700 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Edit
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onDelete(task.id)}
          className="rounded-lg border border-rose-300 px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Delete
        </button>
      </div>
    </article>
  );
};
