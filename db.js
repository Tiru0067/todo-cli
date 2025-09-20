import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define the path to the SQLite database file
const dbPath = path.resolve(__dirname, path.join("data", "todo.db"));

export async function getDb() {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
  return db;
}
