import { useCallback, useEffect, useMemo, useState } from "react";
import { TaskFilters } from "../components/TaskFilters";
import { TaskForm } from "../components/TaskForm";
import { TaskItem } from "../components/TaskItem";
import { useAuth } from "../hooks/useAuth";
import { taskService } from "../services/task.service";
import type { Task, TaskStatusFilter } from "../types";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskStatusFilter>("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState<number | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.list(filter);
      setTasks(data);
    } catch (loadError) {
      setError(getApiErrorMessage(loadError, "Could not load tasks"));
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  const handleCreateOrUpdate = async (payload: { title: string; description: string | null }) => {
    setSaving(true);
    setError(null);

    try {
      if (taskToEdit) {
        await taskService.update(taskToEdit.id, payload);
      } else {
        await taskService.create({
          title: payload.title,
          description: payload.description ?? undefined,
        });
      }
      setTaskToEdit(null);
      await loadTasks();
    } catch (submitError) {
      setError(getApiErrorMessage(submitError, "Could not save task"));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    setBusyTaskId(task.id);
    setError(null);
    try {
      await taskService.update(task.id, { completed: !task.completed });
      await loadTasks();
    } catch (toggleError) {
      setError(getApiErrorMessage(toggleError, "Could not update task status"));
    } finally {
      setBusyTaskId(null);
    }
  };

  const handleDelete = async (taskId: number) => {
    setBusyTaskId(taskId);
    setError(null);
    try {
      await taskService.remove(taskId);
      if (taskToEdit?.id === taskId) {
        setTaskToEdit(null);
      }
      await loadTasks();
    } catch (deleteError) {
      setError(getApiErrorMessage(deleteError, "Could not delete task"));
    } finally {
      setBusyTaskId(null);
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8">
      <header className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Logged in as {user?.email}</p>
            <h1 className="text-2xl font-bold text-slate-900">Task Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Logout
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-sm text-slate-500">Total</p>
            <p className="text-xl font-semibold text-slate-900">{taskStats.total}</p>
          </div>
          <div className="rounded-lg bg-emerald-50 p-3">
            <p className="text-sm text-emerald-600">Completed</p>
            <p className="text-xl font-semibold text-emerald-800">{taskStats.completed}</p>
          </div>
          <div className="rounded-lg bg-amber-50 p-3">
            <p className="text-sm text-amber-600">Pending</p>
            <p className="text-xl font-semibold text-amber-800">{taskStats.pending}</p>
          </div>
        </div>
      </header>

      <section className="mb-6">
        <TaskForm
          key={taskToEdit ? `edit-${taskToEdit.id}` : "create"}
          onSubmit={handleCreateOrUpdate}
          taskToEdit={taskToEdit}
          onCancelEdit={() => setTaskToEdit(null)}
          loading={saving}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Your Tasks</h2>
          <TaskFilters value={filter} onChange={setFilter} />
        </div>

        {error && (
          <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-slate-600">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
            No tasks found for the selected filter.
          </div>
        ) : (
          <div className="grid gap-3">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleComplete}
                onEdit={setTaskToEdit}
                onDelete={handleDelete}
                busyTaskId={busyTaskId}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
