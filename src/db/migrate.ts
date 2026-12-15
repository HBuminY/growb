import { existsSync } from "node:fs";
import path from "node:path";

import { migrate } from "drizzle-orm/mysql2/migrator";

import { getDb } from "./client";
import { mysqlConfigured } from "./hostinger";

function migrationsFolder(): string {
  const candidates = [
    path.join(process.cwd(), "drizzle"),
    path.join(process.cwd(), ".next", "standalone", "drizzle"),
    path.join(process.cwd(), "standalone", "drizzle"),
  ];
  const found = candidates.find((dir) =>
    existsSync(path.join(dir, "meta", "_journal.json")),
  );

  if (!found) {
    throw new Error(
      `Can't find drizzle/meta/_journal.json. Looked in: ${candidates.join("; ")}`,
    );
  }

  return found;
}

/** Applies drizzle/ on the running server. Skipped while `next build` is running. */
export async function applyMigrations(): Promise<void> {
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  if (!mysqlConfigured()) {
    console.log("MySQL is not configured. Skipping database migrations.");
    return;
  }

  const folder = migrationsFolder();
  console.log(`Applying database migrations from ${folder}`);
  await migrate(getDb(), { migrationsFolder: folder });
  console.log("Database migrations applied.");
}
