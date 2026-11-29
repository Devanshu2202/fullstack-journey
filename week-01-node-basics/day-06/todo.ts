import fs from "node:fs/promises";
import path from "node:path";

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const filePath = path.join(import.meta.dirname, "tasks.json");

// ---------- helpers ----------

async function loadTasks(): Promise<Task[]> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as Task[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    if (err instanceof SyntaxError) {
      throw new Error("tasks.json is damaged. Fix it or delete the file.");
    }
    throw err;
  }
}

async function saveTasks(tasks: Task[]): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

function parseId(idText: string | undefined): number | null {
  const id = Number(idText);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// ---------- commands ----------

async function addTask(title: string): Promise<void> {
  if (!title.trim()) {
    console.log('Please give a task title. Example: add "Buy milk"');
    return;
  }
  const tasks = await loadTasks();
  const id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  tasks.push({ id, title: title.trim(), done: false });
  await saveTasks(tasks);
  console.log(`Added task ${id}: ${title.trim()}`);
}

async function listTasks(): Promise<void> {
  const tasks = await loadTasks();
  if (tasks.length === 0) {
    console.log('No tasks yet. Add one with: add "Your task"');
    return;
  }
  for (const task of tasks) {
    console.log(`${task.id}. ${task.done ? "[x]" : "[ ]"} ${task.title}`);
  }
}

async function markDone(idText: string | undefined): Promise<void> {
  const id = parseId(idText);
  if (id === null) {
    console.log("Please give a valid task number. Example: done 1");
    return;
  }
  const tasks = await loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task ${id} not found.`);
    return;
  }
  task.done = true;
  await saveTasks(tasks);
  console.log(`Marked task ${id} as done.`);
}

async function editTask(idText: string | undefined, title: string): Promise<void> {
  const id = parseId(idText);
  if (id === null || !title.trim()) {
    console.log('Usage: edit <id> "New title"');
    return;
  }
  const tasks = await loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task ${id} not found.`);
    return;
  }
  task.title = title.trim();
  await saveTasks(tasks);
  console.log(`Updated task ${id}.`);
}

async function deleteTask(idText: string | undefined): Promise<void> {
  const id = parseId(idText);
  if (id === null) {
    console.log("Please give a valid task number. Example: delete 1");
    return;
  }
  const tasks = await loadTasks();
  const remaining = tasks.filter((t) => t.id !== id);
  if (remaining.length === tasks.length) {
    console.log(`Task ${id} not found.`);
    return;
  }
  await saveTasks(remaining);
  console.log(`Deleted task ${id}.`);
}

// ---------- main ----------

async function main(): Promise<void> {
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
    case "edit":
      await editTask(args[0], args.slice(1).join(" "));
      break;
    case "delete":
      await deleteTask(args[0]);
      break;
    default:
      console.log("Commands: add <title> | list | done <id> | edit <id> <title> | delete <id>");
  }
}

main().catch((err) => {
  console.error("Error:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});