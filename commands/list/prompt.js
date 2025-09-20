import enquirer from "enquirer";
import { formatTaskMessage } from "./display.js";
import chalk from "chalk";

const { Select } = enquirer;

export async function selectTaskPrompt(todos, db) {
  const taskPrompt = new Select({
    name: "todo",
    message: `${chalk.blue(
      "Select"
    )} a task (Space = toggle completion, Enter = more ${chalk.blue(
      "options"
    )}):\n`,
    choices: todos.map((t, i) => ({
      name: String(t.id),
      message: formatTaskMessage(t, i),
      value: t.id,
    })),
    // Optional: show numbers without using "..."
    pointer: "▶", // custom arrow
    format: (val) => val, // prevents "..."
    result: (val) => val, // return the value directly
  });

  // Handle space key to toggle completion
  taskPrompt.on("keypress", async (_, key) => {
    if (key.name === "space") {
      const idx = await taskPrompt.index;
      const todo = todos[idx];
      if (!todo) return;
      await db.run(
        "UPDATE TODOS SET completed = NOT completed WHERE ID = ?",
        todo.id
      );
      todo.completed = !todo.completed;
      taskPrompt.choices[idx].message = formatTaskMessage(todo, idx);
      taskPrompt.render();
    }
  });

  try {
    const selectedId = await taskPrompt.run();
    return selectedId;
  } catch (err) {
    if (err === "") {
      // User pressed Ctrl+C, just exit silently
      console.clear();
      process.exit(0);
    }
    throw err;
  }
}
