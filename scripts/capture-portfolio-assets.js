const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const FRONTEND_URL = "https://taskmgt-webapp.vercel.app";
const OUTPUT_DIR = path.resolve(__dirname, "..", "docs", "assets");

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  ensureDir(OUTPUT_DIR);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  try {
    await page.goto(FRONTEND_URL, { waitUntil: "networkidle", timeout: 120000 });
    await page.screenshot({
      path: path.join(OUTPUT_DIR, "01-login-screen.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "No account? Register" }).click();
    await page.getByLabel("Name").fill("Portfolio Demo");
    const email = `portfolio_${Date.now()}@example.com`;
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("demo123456");
    await page.getByRole("button", { name: "Create Account" }).click();

    await page.getByRole("heading", { name: "Task Dashboard" }).waitFor({ timeout: 30000 });
    await wait(1200);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, "02-dashboard-empty.png"),
      fullPage: true,
    });

    await page.getByPlaceholder("Task title").fill("Ship portfolio-ready task app");
    await page
      .getByPlaceholder("Description (optional)")
      .fill("Deploy MVP, validate end-to-end flow, and document decisions.");
    await page.getByRole("button", { name: "Add Task" }).click();

    await page.getByText("Ship portfolio-ready task app").waitFor({ timeout: 30000 });
    await wait(1200);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, "03-dashboard-with-task.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "Mark Complete" }).first().click();
    await page.getByText("Completed").first().waitFor({ timeout: 30000 });
    await page.getByRole("button", { name: "Completed" }).first().click();
    await wait(1000);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, "04-filter-completed.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "All" }).first().click();
    await wait(600);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, "05-flow-final.png"),
      fullPage: true,
    });
  } finally {
    await context.close();
    await browser.close();
  }
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
