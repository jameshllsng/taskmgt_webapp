import { db } from "./config/db";
import { env } from "./config/env";
import { app } from "./app";

const server = app.listen(env.port, () => {
  console.log(`Backend running on http://localhost:${env.port}`);
});

const shutdown = async (): Promise<void> => {
  server.close(async () => {
    await db.end();
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
