import { db } from "../../config/db";
import { AppError } from "../../utils/appError";
import { CreateTaskInput, TaskFilterInput, UpdateTaskInput } from "./task.schemas";

export type Task = {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
};

type TaskListItem = Omit<Task, "user_id">;

const mapTask = (task: Task): TaskListItem => ({
  id: task.id,
  title: task.title,
  description: task.description,
  completed: task.completed,
  created_at: task.created_at,
  updated_at: task.updated_at,
});

export const taskService = {
  async list(userId: number, filter: TaskFilterInput): Promise<TaskListItem[]> {
    let query = `
      SELECT id, user_id, title, description, completed, created_at, updated_at
      FROM tasks
      WHERE user_id = $1
    `;
    const params: Array<number | boolean> = [userId];

    if (filter.status === "completed") {
      query += " AND completed = $2";
      params.push(true);
    }

    if (filter.status === "pending") {
      query += " AND completed = $2";
      params.push(false);
    }

    query += " ORDER BY created_at DESC";

    const result = await db.query<Task>(query, params);
    return result.rows.map(mapTask);
  },

  async create(userId: number, input: CreateTaskInput): Promise<TaskListItem> {
    const description = input.description?.trim() ? input.description : null;

    const result = await db.query<Task>(
      `INSERT INTO tasks (user_id, title, description)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, title, description, completed, created_at, updated_at`,
      [userId, input.title, description],
    );

    const task = result.rows[0];
    if (!task) {
      throw new AppError("Unable to create task", 500);
    }

    return mapTask(task);
  },

  async update(userId: number, taskId: number, input: UpdateTaskInput): Promise<TaskListItem> {
    const existing = await db.query<Task>(
      "SELECT id, user_id, title, description, completed, created_at, updated_at FROM tasks WHERE id = $1 AND user_id = $2",
      [taskId, userId],
    );

    const task = existing.rows[0];
    if (!task) {
      throw new AppError("Task not found", 404);
    }

    const title = input.title ?? task.title;
    const description = input.description !== undefined ? input.description : task.description;
    const completed = input.completed ?? task.completed;

    const updated = await db.query<Task>(
      `UPDATE tasks
       SET title = $1, description = $2, completed = $3, updated_at = NOW()
       WHERE id = $4 AND user_id = $5
       RETURNING id, user_id, title, description, completed, created_at, updated_at`,
      [title, description, completed, taskId, userId],
    );

    const updatedTask = updated.rows[0];
    if (!updatedTask) {
      throw new AppError("Unable to update task", 500);
    }

    return mapTask(updatedTask);
  },

  async remove(userId: number, taskId: number): Promise<void> {
    const deleted = await db.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id",
      [taskId, userId],
    );

    if (!deleted.rowCount) {
      throw new AppError("Task not found", 404);
    }
  },
};
