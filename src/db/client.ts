import "server-only";

import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import { mysqlPoolOptions } from "./hostinger";

type Database = MySql2Database;

const globalForDb = globalThis as typeof globalThis & {
  __growbMysqlPool?: mysql.Pool;
  __growbDb?: Database;
};

export function getDb(): Database {
  if (!globalForDb.__growbDb) {
    const pool =
      globalForDb.__growbMysqlPool ?? mysql.createPool(mysqlPoolOptions());
    globalForDb.__growbMysqlPool = pool;
    globalForDb.__growbDb = drizzle({ client: pool, mode: "default" });
  }

  return globalForDb.__growbDb;
}
