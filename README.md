# Todo CLI

A simple and powerful Node.js command-line todo manager. Organize your tasks, mark them complete, edit, and delete from your terminal. Data is stored locally using SQLite in the `data/` folder.

## Features

- Add, list, edit, complete, and delete tasks
- Filter tasks by status (all, completed, pending)
- Interactive CLI prompts powered by [Enquirer](https://github.com/enquirer/enquirer)
- Colorful output using [Chalk](https://github.com/chalk/chalk)
- Persistent storage with SQLite

## Installation

```bash
git clone https://github.com/yourusername/todo-cli.git
cd todo-cli
npm install
```

## Usage

Run the CLI using:

```bash
npm start
# or if installed globally
todo <command> [options]
```

### Common Commands

#### Add a Task

```bash
todo add "Buy groceries"
```

#### List Tasks

```bash
todo list all
todo list completed
todo list pending
```

#### Edit a Task

```bash
todo edit 3 "Buy groceries and cook dinner"
```

#### Toggle Completion

```bash
todo complete 3
todo uncomplete 3
```

#### Delete a Task

```bash
todo delete 3
```

### Interactive Mode

Just run:

```bash
todo
```

You'll be guided through prompts to manage your tasks interactively.

## Data Storage

All tasks are stored in a local SQLite database at `data/todos.db`. No cloud required—your data stays with you.

## Example Usage

```bash
# Add a new task
todo add "Read a book"

# List tasks to see and manage them interactively
todo list all
# Then select a task to edit, complete/mark as pending, or delete
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

MIT
