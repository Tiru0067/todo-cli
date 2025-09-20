import chalk from "chalk";
import { getDb } from "../db.js";
import { program } from "commander";

export const add = async (title, options) => {
  if (
    options.priority &&
    !["low", "medium", "high"].includes(options.priority)
  ) {
    console.error(
      `${chalk.red(
        "Error:"
      )} Priority must be one of 'low', 'medium', or 'high'.`
    );
    program.outputHelp();
    process.exit(1);
  }

  const db = await getDb();
  // Generate placeholders, keys, and values for the SQL query
  const placeholders = Object.values({ title, ...options })
    .map(() => "?")
    .join(",");
  const keys = Object.keys({ title, ...options }).join(", ");
  const values = Object.values({ title, ...options });
  const sql = `INSERT INTO todos (${keys}) VALUES (${placeholders})`;
  const result = await db.run(sql, values);
  if (!result || result.changes === 0) {
    console.error(`${chalk.red("Error:")} Failed to add todo.`);
    process.exit(1);
  }
  console.log(`Successfully added todo: ${chalk.green(title)}`);
};
