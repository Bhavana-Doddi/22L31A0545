import express from "express";
import cors from "cors";
import { loggingMiddleware } from "../middleware/loggingMiddleware.js";
import { Log } from "../middleware/log.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);

const urlDB = {};

app.post("/shorten", (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) {
    Log("backend", "error", "handler", "Missing originalUrl in request body");
    return res.status(400).json({ error: "Original URL required" });
  }
  try {
    const shortId = Math.random().toString(36).substring(2, 8);
    const shortUrl = `http://localhost:5000/${shortId}`;
    urlDB[shortId] = originalUrl;
    Log("backend", "info", "shortener", `Generated short URL ${shortId} for ${originalUrl}`);
    res.json({ shortUrl });
  } catch (err) {
    Log("backend", "fatal", "shortener", `Unexpected failure: ${err.message}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/:id", (req, res) => {
  const { id } = req.params;
  const originalUrl = urlDB[id];
  if (originalUrl) {
    Log("backend", "info", "redirect", `Redirecting ${id} -> ${originalUrl}`);
    res.redirect(originalUrl);
  } else {
    Log("backend", "warn", "redirect", `Invalid short ID: ${id}`);
    res.status(404).send("URL not found");
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  Log("backend", "info", "server", `Server running at http://localhost:${PORT}`);
});