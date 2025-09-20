#!/usr/bin/env node
import { Command } from "commander";
import { initDb } from "./initDb.js";
import { add } from "./commands/add.js";
// import { list } from "./commands/list.js";
import { list } from "./commands/list/index.js";
const program = new Command();

process.on("SIGINT", () => {
  console.log("\nExiting...");
  process.exit(1);
});

program
  .name("todo-cli")
  .description("A simple CLI to manage your todo list")
  .version("1.0.0");
program.hook("preAction", async () => {
  await initDb();
});

program
  .command("add")
  .argument("<title>", "Task title")
  .option(
    "-p, --priority <priority>",
    "Priority of the task (low, medium, high)"
  )
  .action((title, options) => {
    add(title, options);
  });

program
  .command("list")
  .argument("[filter]", "Filter tasks (all, completed, pending)", "all")
  .action((filter) => {
    list(filter);
  });
program.parse(process.argv);
