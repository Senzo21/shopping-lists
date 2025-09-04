import express, { Request, Response, NextFunction } from "express";
import itemsRouter from "./routes/items";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use("/items", itemsRouter);

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});