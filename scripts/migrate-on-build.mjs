import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
loadEnvConfig(root);

const user = process.env.DB_USER?.trim() ?? "";
const database = process.env.DB_NAME?.trim() ?? "";
const password = process.env.DB_PASSWORD ?? "";
const url = process.env.DATABASE_URL?.trim() ?? "";

if (!user && !database && !password && !url) {
  console.log("MySQL is not configured. Skipping database migrations.");
  process.exit(0);
}

const result = spawnSync(
  process.execPath,
  [join(root, "node_modules/drizzle-kit/bin.cjs"), "migrate"],
  { cwd: root, stdio: "inherit" },
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
