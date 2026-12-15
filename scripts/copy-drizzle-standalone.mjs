import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "drizzle");
const standalone = join(root, ".next", "standalone");

if (!existsSync(join(source, "meta", "_journal.json"))) {
  console.error("drizzle/meta/_journal.json is missing.");
  process.exit(1);
}

if (!existsSync(standalone)) {
  process.exit(0);
}

cpSync(source, join(standalone, "drizzle"), { recursive: true });
console.log("Copied drizzle migrations into the standalone server.");
