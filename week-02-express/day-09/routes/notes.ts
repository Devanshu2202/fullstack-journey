import { Router } from "express";

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

let notes: Note[] = [
  { id: 1, title: "Learn Express", content: "Routers and middleware", createdAt: new Date().toISOString() },
  { id: 2, title: "Learn Zod", content: "Validation comes on Day 10", createdAt: new Date().toISOString() },
];
let nextId = 3;

const router = Router();

function parseId(text: string): number | null {
  const id = Number(text);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /api/notes  or  /api/notes?search=express
router.get("/", (req, res) => {
  const search =
    typeof req.query.search === "string" ? req.query.search.toLowerCase() : "";

  const result = search
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(search) ||
          n.content.toLowerCase().includes(search)
      )
    : notes;

  res.json(result);
});

// GET /api/notes/:id
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id must be a positive whole number" });
    return;
  }

  const note = notes.find((n) => n.id === id);
  if (!note) {
    res.status(404).json({ error: `Note ${id} not found` });
    return;
  }

  res.json(note);
});

// POST /api/notes
router.post("/", (req, res) => {
  const { title, content } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title is required and must be text" });
    return;
  }
  if (content !== undefined && typeof content !== "string") {
    res.status(400).json({ error: "content must be text" });
    return;
  }

  const note: Note = {
    id: nextId++,
    title: title.trim(),
    content: content?.trim() ?? "",
    createdAt: new Date().toISOString(),
  };
  notes.push(note);

  res.status(201).json(note);
});

// PATCH /api/notes/:id  (send only the fields you want to change)
router.patch("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id must be a positive whole number" });
    return;
  }

  const note = notes.find((n) => n.id === id);
  if (!note) {
    res.status(404).json({ error: `Note ${id} not found` });
    return;
  }

  const { title, content } = req.body ?? {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      res.status(400).json({ error: "title must be non-empty text" });
      return;
    }
    note.title = title.trim();
  }
  if (content !== undefined) {
    if (typeof content !== "string") {
      res.status(400).json({ error: "content must be text" });
      return;
    }
    note.content = content.trim();
  }

  res.json(note);
});

// DELETE /api/notes/:id
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id must be a positive whole number" });
    return;
  }

  const exists = notes.some((n) => n.id === id);
  if (!exists) {
    res.status(404).json({ error: `Note ${id} not found` });
    return;
  }

  notes = notes.filter((n) => n.id !== id);
  res.status(204).send();
});

export default router;