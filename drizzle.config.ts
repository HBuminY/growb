import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

import { mysqlCredentials } from "./src/db/hostinger";

loadEnvConfig(process.cwd());

const command = process.argv.find((arg) =>
  [
    "generate",
    "migrate",
    "push",
    "studio",
    "introspect",
    "pull",
    "check",
    "up",
  ].includes(arg),
);

const needsDatabase =
  command !== undefined &&
  command !== "generate" &&
  command !== "check" &&
  command !== "up";

const credentials = mysqlCredentials({ required: needsDatabase });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    host: credentials.host,
    port: credentials.port,
    user: credentials.user,
    password: credentials.password,
    database: credentials.database,
  },
});
