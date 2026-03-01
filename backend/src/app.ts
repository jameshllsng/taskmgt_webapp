import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { requireAuth } from "./middleware/auth.middleware";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";
import { authRouter } from "./modules/auth/auth.routes";
import { taskRouter } from "./modules/tasks/task.routes";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl,
  }),
);
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/tasks", requireAuth, taskRouter);

app.use(notFoundHandler);
app.use(errorHandler);
