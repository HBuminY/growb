import { sql } from "drizzle-orm";
import { connection, NextResponse } from "next/server";

import { getDb } from "@/db/client";
import { getFirebaseAdmin } from "@/lib/firebase-admin";

const CHECK_TIMEOUT_MS = 5000;

type Health = "healthy" | "unhealthy";

async function isHealthy(check: () => Promise<unknown>): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      Promise.resolve().then(check),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), CHECK_TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function firebaseReachable(): Promise<void> {
  const credential = getFirebaseAdmin().options.credential;
  if (!credential) {
    throw new Error("Firebase credential is missing.");
  }
  const token = await credential.getAccessToken();
  if (!token.access_token) {
    throw new Error("Firebase access token was empty.");
  }
}

async function databaseReachable(): Promise<void> {
  await getDb().execute(sql`select 1`);
}

function label(ok: boolean): Health {
  return ok ? "healthy" : "unhealthy";
}

export async function GET() {
  await connection();

  const [firebaseOk, databaseOk] = await Promise.all([
    isHealthy(firebaseReachable),
    isHealthy(databaseReachable),
  ]);

  const body = {
    firebase: label(firebaseOk),
    db: label(databaseOk),
  };

  return NextResponse.json(body, {
    status: firebaseOk && databaseOk ? 200 : 503,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
