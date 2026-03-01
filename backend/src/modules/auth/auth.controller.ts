import { Request, Response } from "express";
import { authService } from "./auth.service";
import { loginSchema, registerSchema } from "./auth.schemas";

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    const payload = registerSchema.parse(req.body);
    const data = await authService.register(payload);

    res.status(201).json(data);
  },

  async login(req: Request, res: Response): Promise<void> {
    const payload = loginSchema.parse(req.body);
    const data = await authService.login(payload);

    res.status(200).json(data);
  },
};
