import { Router, Request, Response } from "express";
import { Item } from "../models/item";

const router = Router();

// In-memory store
let items: Item[] = [];
let idCounter = 1;

// GET all items
router.get("/", (req: Request, res: Response) => {
  res.json(items);
});

// GET item by ID
router.get("/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  res.json(item);
});

// POST new item
router.post("/", (req: Request, res: Response) => {
  const { name, quantity } = req.body;
  if (!name || !quantity) {
    return res.status(400).json({ error: "Name and quantity are required" });
  }
  const newItem: Item = {
    id: idCounter++,
    name,
    quantity,
    purchased: false,
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT update item
router.put("/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  const { name, quantity, purchased } = req.body;
  if (name !== undefined) item.name = name;
  if (quantity !== undefined) item.quantity = quantity;
  if (purchased !== undefined) item.purchased = purchased;

  res.json(item);
});

// DELETE item
router.delete("/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }
  items.splice(index, 1);
  res.status(204).send();
});

export default router;