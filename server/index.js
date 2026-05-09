import express from "express";
import cors from "cors";
import { developers } from "./data.js";
import { computeDeveloperSummary, computeManagerSummary } from "./metrics.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "*"
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Developer Productivity MVP API is running" });
});

app.get("/api/developers", (req, res) => {
  res.json(developers);
});

app.get("/api/summary/:developerId", (req, res) => {
  const month = req.query.month || "2026-04";
  const summary = computeDeveloperSummary(req.params.developerId, month);

  if (!summary) {
    return res.status(404).json({ message: "Developer not found" });
  }

  res.json(summary);
});

app.get("/api/manager-summary", (req, res) => {
  const month = req.query.month || "2026-04";
  res.json(computeManagerSummary(month));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});