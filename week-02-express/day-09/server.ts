import express from "express";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import notesRouter from "./routes/notes.js";

const app = express();
const PORT = 3000;

// 1. Middleware that runs for every request
app.use(logger);
app.use(express.json());

// 2. Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/notes", notesRouter);

// 3. These two must come LAST
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});