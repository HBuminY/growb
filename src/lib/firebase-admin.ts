import "server-only";

import {
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount,
} from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not set.`);
  }
  return value;
}

function privateKey(value: string): string {
  const unquoted = value.trim().replace(/^["']|["']$/g, "");
  return unquoted.replace(/\\n/g, "\n");
}

function serviceAccountFromJson(json: string): ServiceAccount {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON must be a service account object.",
    );
  }

  const account = parsed as {
    project_id?: unknown;
    projectId?: unknown;
    client_email?: unknown;
    clientEmail?: unknown;
    private_key?: unknown;
    privateKey?: unknown;
  };

  const projectId = account.project_id ?? account.projectId;
  const clientEmail = account.client_email ?? account.clientEmail;
  const key = account.private_key ?? account.privateKey;

  if (
    typeof projectId !== "string" ||
    typeof clientEmail !== "string" ||
    typeof key !== "string"
  ) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON must include project_id, client_email, and private_key.",
    );
  }

  return {
    projectId,
    clientEmail,
    privateKey: privateKey(key),
  };
}

function firebaseCredential() {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (json) return cert(serviceAccountFromJson(json));

  return cert({
    projectId: required("FIREBASE_PROJECT_ID"),
    clientEmail: required("FIREBASE_CLIENT_EMAIL"),
    privateKey: privateKey(required("FIREBASE_PRIVATE_KEY")),
  });
}

export function getFirebaseAdmin(): App {
  const existing = getApps()[0];
  if (existing) return existing;

  try {
    return initializeApp({ credential: firebaseCredential() });
  } catch (error) {
    const raced = getApps()[0];
    if (raced) return raced;
    throw error;
  }
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseAdmin());
}
