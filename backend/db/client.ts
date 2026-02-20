import { MongoClient, Db } from 'mongodb';
import * as dotenv from 'dotenv';

dotenv.config();

const uri = process.env.DATABASE_URL;
if (!uri) {
  throw new Error('DATABASE_URL is not set in .env');
}

const DB_NAME = 'inventorymaster';

let client: MongoClient;
let db: Db;

export async function connectDB(): Promise<Db> {
  if (db) return db; // reuse existing connection

  client = new MongoClient(uri as string);
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`✅ Connected to MongoDB Atlas — database: "${DB_NAME}"`);
  return db;
}

export function getDB(): Db {
  if (!db) throw new Error('Database not connected. Call connectDB() first.');
  return db;
}
