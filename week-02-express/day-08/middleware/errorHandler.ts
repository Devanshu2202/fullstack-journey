import type { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error("Unexpected error:", err);
  res.status(500).json({ error: "Something went wrong on the server" });
}