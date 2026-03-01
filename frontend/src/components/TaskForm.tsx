import { useState } from "react";
import type { FormEvent } from "react";
import type { Task } from "../types";

type TaskFormProps = {
  onSubmit: (payload: { title: string; description: string | null }) => Promise<void>;
  taskToEdit: Task | null;
  onCancelEdit: () => void;
  loading: boolean;
};

export const TaskForm = ({ onSubmit, taskToEdit, onCancelEdit, loading }: TaskFormProps) => {
  const [title, setTitle] = useState(taskToEdit?.title ?? "");
  const [description, setDescription] = useState(taskToEdit?.description ?? "");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      return;
    }

    await onSubmit({
      title: normalizedTitle,
      description: description.trim() || null,
    });

    if (!taskToEdit) {
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold text-slate-900">
        {taskToEdit ? "Edit Task" : "Create Task"}
      </h2>
      <input
        className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-500"
        placeholder="Task title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
        minLength={1}
      />
      <textarea
        className="min-h-24 rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-500"
        placeholder="Description (optional)"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : taskToEdit ? "Update Task" : "Add Task"}
        </button>
        {taskToEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
