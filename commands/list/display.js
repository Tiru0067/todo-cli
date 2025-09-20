import chalk from "chalk";

export function formatTaskMessage(todo, index) {
  return todo.completed
    ? chalk.strikethrough(chalk.gray(`${index + 1}. ${todo.title}`))
    : `${index + 1}. ${todo.title}`;
}

export function showTasks(todos) {
  todos.forEach((t, i) => {
    console.log(formatTaskMessage(t, i));
  });
}
