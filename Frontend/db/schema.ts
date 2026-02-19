import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  sku: text('sku').notNull().unique(),
  buyingPrice: real('buying_price').notNull(),
  sellingPrice: real('selling_price').notNull(),
  quantity: integer('quantity').notNull(),
  category: text('category').notNull(),
});
