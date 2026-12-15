export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  const { applyMigrations } = await import("./db/migrate");
  await applyMigrations();
}
