import { Router } from "express";

interface Note {
  id: number;
  title: string;
  content: string;
}

const notes: Note[] = [
  { id: 1, title: "Learn Express", content: "Routers and middleware" },
  { id: 2, title: "Learn Zod", content: "Validation comes on Day 10" },
];

const router = Router();

// GET /api/notes
router.get("/", (req, res) => {
  res.json(notes);
});

// GET /api/notes/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const note = notes.find((n) => n.id === id);
  if (!note) {
    res.status(404).json({ error: `Note ${id} not found` });
    return;
  }

  res.json(note);
});

// GET /api/notes/crash  (only for testing the error handler, remove later)
export default router;

