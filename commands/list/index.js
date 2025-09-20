import { getDb } from "../../db.js";
import chalk from "chalk";
import { program } from "commander";
import { handleTaskAction } from "./actions.js";
import { selectTaskPrompt } from "./prompt.js";

export const list = async (filter) => {
  const db = await getDb();

  if (!["all", "completed", "pending"].includes(filter)) {
    console.error(
      `${chalk.red("✗")} Invalid filter. Use: todo list [all|completed|pending]`
    );
    program.outputHelp();
    process.exit(1);
  }

  let condition = "";
  if (filter === "completed") condition = "WHERE completed = 1";
  if (filter === "pending") condition = "WHERE completed = 0";

  let keepListing = true;

  while (keepListing) {
    console.clear();

    const sql = `
      SELECT * FROM todos ${condition} 
      ORDER BY 
        CASE priority
          WHEN 'high' THEN 1
          WHEN 'medium' THEN 2
          WHEN 'low' THEN 3
          ELSE 4
        END,
        id ASC
    `;
    let todos = await db.all(sql);

    if (todos.length === 0) {
      console.log(chalk.yellow("No tasks found."));
      return;
    }

    const selectedId = await selectTaskPrompt(todos, db);
    if (!selectedId) return;

    const selectedTodo = todos.find((t) => t.id == selectedId);
    if (!selectedTodo) return;

    console.clear();
    const action = await handleTaskAction(selectedTodo, todos, db);

    if (action === "exit") keepListing = false;
  }
};
