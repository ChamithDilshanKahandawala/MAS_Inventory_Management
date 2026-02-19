import { db, initDb } from "./index";
import { products } from "./schema";
import { desc } from "drizzle-orm";

export async function addProduct(product: typeof products.$inferInsert) {
  await initDb(); // Ensure the database structure is ready
  return await db.insert(products).values(product);
}

export async function getProducts() {
  await initDb(); // Ensure the database structure is ready
  return await db.select().from(products).orderBy(desc(products.id));
}
