import chalk from "chalk";
import enquirer from "enquirer";

const { Input, Select } = enquirer;

export async function handleTaskAction(todo, todos, db) {
  try {
    const submenu = new Select({
      name: "action",
      message: `Task: ${todo.title}\nChoose an action:`,
      choices: [
        todo.completed ? "mark as pending" : "complete",
        "Edit",
        "delete",
        "back",
        "exit",
      ],
    });

    const action = await submenu.run();

    switch (action) {
      case "complete":
      case "mark as pending":
        await db.run(
          "UPDATE TODOS SET completed = NOT completed WHERE ID = ?",
          todo.id
        );
        todo.completed = !todo.completed;
        console.log(chalk.green("Toggled completion successfully."));
        break;

      case "Edit":
        const newTitle = await new Input({
          name: "newTitle",
          message: "Enter new task title:",
          initial: todo.title,
        }).run();

        const newPriority = await new Select({
          name: "newPriority",
          message: "Select new priority:",
          choices: ["low", "medium", "high"],
          initial: todo.priority,
        }).run();

        await db.run(
          "UPDATE TODOS SET title = ?, priority = ? WHERE ID = ?",
          newTitle,
          newPriority,
          todo.id
        );
        todo.title = newTitle;
        todo.priority = newPriority;
        console.log(chalk.green("Task updated successfully."));
        break;

      case "delete":
        const del = await db.run("DELETE FROM TODOS WHERE ID = ?", todo.id);
        if (del.changes === 0) {
          console.log(chalk.red("✗ Failed to delete the task."));
          break;
        }
        const idx = todos.findIndex((t) => t.id === todo.id);
        if (idx > -1) todos.splice(idx, 1);
        console.log(chalk.green("Task deleted successfully."));
        break;

      case "back":
        break;

      case "exit":
        return "exit";
    }
  } catch (err) {
    if (err === "") {
      // User pressed Ctrl+C, just exit silently
      console.clear();
      process.exit(0);
    }
    throw err;
  }
}
