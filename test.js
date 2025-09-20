import inquirer from "inquirer";

const main = async () => {
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "What do you want to do?",
      choices: ["Add Todo", "List Todos", "Delete Todo", "Exit"],
    },
  ]);

  console.log("You selected:", action);
};

main();
