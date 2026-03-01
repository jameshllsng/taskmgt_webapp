import { Request, Response } from "express";
import { AppError } from "../../utils/appError";
import { createTaskSchema, taskFilterSchema, updateTaskSchema } from "./task.schemas";
import { taskService } from "./task.service";

const getAuthUserId = (req: Request): number => {
  const userId = req.user?.userId;
  if (!userId) {
    throw new AppError("Unauthorized", 401);
  }
  return userId;
};

export const taskController = {
  async list(req: Request, res: Response): Promise<void> {
    const userId = getAuthUserId(req);
    const filter = taskFilterSchema.parse(req.query);
    const tasks = await taskService.list(userId, filter);

    res.status(200).json(tasks);
  },

  async create(req: Request, res: Response): Promise<void> {
    const userId = getAuthUserId(req);
    const payload = createTaskSchema.parse(req.body);
    const task = await taskService.create(userId, payload);

    res.status(201).json(task);
  },

  async update(req: Request, res: Response): Promise<void> {
    const userId = getAuthUserId(req);
    const taskId = Number(req.params.taskId);
    if (Number.isNaN(taskId)) {
      throw new AppError("Invalid task id", 400);
    }

    const payload = updateTaskSchema.parse(req.body);
    const task = await taskService.update(userId, taskId, payload);

    res.status(200).json(task);
  },

  async remove(req: Request, res: Response): Promise<void> {
    const userId = getAuthUserId(req);
    const taskId = Number(req.params.taskId);
    if (Number.isNaN(taskId)) {
      throw new AppError("Invalid task id", 400);
    }

    await taskService.remove(userId, taskId);
    res.status(204).send();
  },
};
