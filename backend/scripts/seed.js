const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const { Pool } = require("pg");

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Missing DATABASE_URL");
}

const demoUserName = (process.env.DEMO_USER_NAME || "Portfolio Demo").trim();
const demoUserEmail = (process.env.DEMO_USER_EMAIL || "demo@taskmgt.app").trim().toLowerCase();
const demoUserPassword = process.env.DEMO_USER_PASSWORD || "demo123456";

const demoTasks = [
  {
    title: "Review authentication flow",
    description: "Create account, login, and verify token-protected routes.",
    completed: true,
  },
  {
    title: "Validate task filters",
    description: "Check all/completed/pending filter behavior.",
    completed: false,
  },
  {
    title: "Assess portfolio quality",
    description: "Confirm clean architecture, env setup, and deployment docs.",
    completed: false,
  },
];

const pool = new Pool({
  connectionString: databaseUrl,
});

async function findOrCreateDemoUser() {
  const existing = await pool.query("SELECT id, name, email FROM users WHERE email = $1", [demoUserEmail]);
  if (existing.rows[0]) {
    return existing.rows[0];
  }

  const passwordHash = await bcrypt.hash(demoUserPassword, 10);
  const inserted = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, name, email`,
    [demoUserName, demoUserEmail, passwordHash],
  );

  return inserted.rows[0];
}

async function seedTasksForUser(userId) {
  const countResult = await pool.query("SELECT COUNT(*)::int AS count FROM tasks WHERE user_id = $1", [userId]);
  const existingCount = countResult.rows[0]?.count ?? 0;

  if (existingCount > 0) {
    return { inserted: 0, skipped: true };
  }

  for (const task of demoTasks) {
    await pool.query(
      `INSERT INTO tasks (user_id, title, description, completed)
       VALUES ($1, $2, $3, $4)`,
      [userId, task.title, task.description, task.completed],
    );
  }

  return { inserted: demoTasks.length, skipped: false };
}

async function run() {
  try {
    const user = await findOrCreateDemoUser();
    const taskSeed = await seedTasksForUser(user.id);

    console.log("Demo seed completed.");
    console.log(`User: ${user.email}`);
    console.log(`Password: ${demoUserPassword}`);
    console.log(
      taskSeed.skipped
        ? "Tasks already existed for this user. No new tasks inserted."
        : `Inserted ${taskSeed.inserted} demo tasks.`,
    );
  } finally {
    await pool.end();
  }
}

run().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
