import express from "express";
import { Cart } from "../models/Cart";
const router = express.Router();

router.get("/", async (_req, res) => {
  const items = await Cart.find().populate("productId");
  res.json(items);
});

router.post("/", async (req, res) => {
  const { productId, qty } = req.body;
  const item = new Cart({ productId, qty });
  await item.save();
  res.status(201).json(item);
});

router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

export default router;
