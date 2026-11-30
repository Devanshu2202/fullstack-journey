import express from "express";

const app = express();
const PORT = 3000;

// Middleware: lets Express read JSON sent in the request body
app.use(express.json());

// 1. Simplest route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// 2. Return JSON
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 3. Route parameter: /api/greet/Devanshu
app.get("/api/greet/:name", (req, res) => {
  const { name } = req.params;
  res.json({ message: `Hello, ${name}!` });
});

// 4. Query string: /api/search?q=node
app.get("/api/search", (req, res) => {
  const { q } = req.query;
  res.json({ youSearchedFor: q ?? null });
});

// 5. POST with a JSON body
app.post("/api/echo", (req, res) => {
  res.status(201).json({ received: req.body });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});