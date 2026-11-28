import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "tasks.json");

async function loadTasks() {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function saveTasks(tasks) {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

async function addTask(title) {
  if (!title) {
    (console,
      log("Please give a task title Example: node todo.js add 'Buy milk'"));
  }

  const tasks = await loadTasks();
  const id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  tasks.push({ id, title, completed: false });
  await saveTasks(tasks);
  console.log(`Added task ${id}: ${title}`);
}

async function listTasks() {
  const tasks = await loadTasks();
  if (tasks.length === 0) {
    console.log('No tasks yet. Add one with: node todo.js add "Your task"');
    return;
  }
  for (const task of tasks) {
    const mark = task.done ? "[x]" : "[ ]";
    console.log(`${task.id}. ${mark} ${task.title}`);
  }
}

async function markDone(idText) {
  const id = Number(idText);
  const tasks = await loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task ${idText} not found.`);
    return;
  }
  task.done = true;
  await saveTasks(tasks);
  console.log(`Marked task ${id} as done.`);
}

async function deleteTask(idText) {
  const id = Number(idText);
  const tasks = await loadTasks();
  const remaining = tasks.filter((t) => t.id !== id);
  if (remaining.length === tasks.length) {
    console.log(`Task ${idText} not found.`);
    return;
  }
  await saveTasks(remaining);
  console.log(`Deleted task ${id}.`);
}

// ---------- main ----------

const [command, ...args] = process.argv.slice(2);

switch (command) {
  case "add":
    await addTask(args.join(" "));
    break;
  case "list":
    await listTasks();
    break;
  case "done":
    await markDone(args[0]);
    break;
  case "delete":
    await deleteTask(args[0]);
    break;
  default:
    console.log("Commands: add <title> | list | done <id> | delete <id>");
}
