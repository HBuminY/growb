import "server-only";

import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "./schema";
import { mysqlPoolOptions } from "./hostinger";

type Database = MySql2Database<typeof schema>;

const globalForDb = globalThis as typeof globalThis & {
  __growbMysqlPool?: mysql.Pool;
  __growbDb?: Database;
};

export function getDb(): Database {
  if (!globalForDb.__growbDb) {
    const pool =
      globalForDb.__growbMysqlPool ?? mysql.createPool(mysqlPoolOptions());
    globalForDb.__growbMysqlPool = pool;
    globalForDb.__growbDb = drizzle({ client: pool, schema, mode: "default" });
  }

  return globalForDb.__growbDb;
}
