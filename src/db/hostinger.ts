import type { PoolOptions } from "mysql2/promise";

/**
 * Shared Hostinger MySQL allows few connections per database user.
 * Raise it with DB_CONNECTION_LIMIT on a plan that allows more.
 */
const HOSTINGER_MYSQL_CONNECTION_LIMIT = 5;
const HOSTINGER_MYSQL_PORT = 3306;

const LOOPBACK_HOSTS = new Set(["", "localhost", "::1", "[::1]"]);

export type MysqlCredentials = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
};

/**
 * Node on Hostinger connects over TCP. `localhost` resolves to IPv6 `::1`,
 * and the MySQL user is not granted for that address.
 */
export function hostingerMysqlHost(host: string | undefined): string {
  const value = host?.trim() ?? "";
  if (LOOPBACK_HOSTS.has(value.toLowerCase())) return "127.0.0.1";
  return value;
}

function mysqlPort(value: string | undefined): number {
  const parsed = Number(value);
  if (!value?.trim() || !Number.isInteger(parsed) || parsed < 1) {
    return HOSTINGER_MYSQL_PORT;
  }
  return parsed;
}

function connectionLimit(value: string | undefined): number {
  const parsed = Number(value);
  if (!value?.trim() || !Number.isInteger(parsed) || parsed < 1) {
    return HOSTINGER_MYSQL_CONNECTION_LIMIT;
  }
  return parsed;
}

function databaseName(pathname: string): string {
  const name = pathname.replace(/^\//, "");
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

function credentialsFromUrl(url: string): MysqlCredentials {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("DATABASE_URL is not a valid mysql:// URL.");
  }

  if (parsed.protocol !== "mysql:") {
    throw new Error("DATABASE_URL must use the mysql:// protocol.");
  }

  const database = databaseName(parsed.pathname);
  if (!parsed.username || !database) {
    throw new Error("DATABASE_URL must include a user and a database name.");
  }

  return {
    host: hostingerMysqlHost(parsed.hostname),
    port: mysqlPort(parsed.port),
    user: parsed.username,
    password: parsed.password,
    database,
  };
}

function readMysqlCredentials(): MysqlCredentials | undefined {
  const user = process.env.DB_USER?.trim() ?? "";
  const database = process.env.DB_NAME?.trim() ?? "";
  const password = process.env.DB_PASSWORD ?? "";
  const url = process.env.DATABASE_URL?.trim() ?? "";
  const configured = Boolean(user || database || password);

  if (configured) {
    const missing = [
      ["DB_USER", user],
      ["DB_PASSWORD", password],
      ["DB_NAME", database],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name);

    if (missing.length > 0) {
      throw new Error(
        `Set ${missing.join(", ")} for the Hostinger MySQL connection.`,
      );
    }

    return {
      host: hostingerMysqlHost(process.env.DB_HOST),
      port: mysqlPort(process.env.DB_PORT),
      user,
      password,
      database,
    };
  }

  if (url) return credentialsFromUrl(url);
  return undefined;
}

/** True when DB_USER or DATABASE_URL names a database. A partial DB_* set still throws. */
export function mysqlConfigured(): boolean {
  return mysqlCredentials({ required: false }).user !== "";
}

export function mysqlCredentials(options?: {
  required?: boolean;
}): MysqlCredentials {
  const credentials = readMysqlCredentials();
  if (credentials) return credentials;

  if (options?.required === false) {
    return {
      host: "127.0.0.1",
      port: HOSTINGER_MYSQL_PORT,
      user: "",
      password: "",
      database: "",
    };
  }

  throw new Error(
    "MySQL credentials are missing. Set DB_USER, DB_PASSWORD, and DB_NAME (Hostinger host 127.0.0.1), or set DATABASE_URL.",
  );
}

export function mysqlPoolOptions(): PoolOptions {
  return {
    ...mysqlCredentials({ required: true }),
    connectionLimit: connectionLimit(process.env.DB_CONNECTION_LIMIT),
    connectTimeout: 5000,
    waitForConnections: true,
    queueLimit: 0,
    enableKeepAlive: true,
    charset: "utf8mb4_unicode_ci",
    timezone: "Z",
  };
}
