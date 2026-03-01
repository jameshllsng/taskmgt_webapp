import { http } from "../api/http";
import type { Task, TaskStatusFilter } from "../types";

type CreateTaskPayload = {
  title: string;
  description?: string;
};

type UpdateTaskPayload = {
  title?: string;
  description?: string | null;
  completed?: boolean;
};

export const taskService = {
  async list(filter: TaskStatusFilter): Promise<Task[]> {
    const response = await http.get<Task[]>("/tasks", {
      params: { status: filter },
    });
    return response.data;
  },

  async create(payload: CreateTaskPayload): Promise<Task> {
    const response = await http.post<Task>("/tasks", payload);
    return response.data;
  },

  async update(taskId: number, payload: UpdateTaskPayload): Promise<Task> {
    const response = await http.put<Task>(`/tasks/${taskId}`, payload);
    return response.data;
  },

  async remove(taskId: number): Promise<void> {
    await http.delete(`/tasks/${taskId}`);
  },
};
