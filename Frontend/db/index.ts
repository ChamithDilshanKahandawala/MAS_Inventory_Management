import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import { products } from "./schema";

export const DATABASE_NAME = 'inventory_master.db';

const expoDb = openDatabaseSync(DATABASE_NAME);
export const db = drizzle(expoDb);

export async function initDb() {
  await expoDb.execAsync(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      sku TEXT NOT NULL UNIQUE,
      buying_price REAL NOT NULL,
      selling_price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      category TEXT NOT NULL
    );
  `);
}
