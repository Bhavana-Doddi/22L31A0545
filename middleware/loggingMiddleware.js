import { Log } from "./log.js";

export function loggingMiddleware(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const msg =  `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;
    Log("backend", "info", "http", msg);
  });
  next();
}