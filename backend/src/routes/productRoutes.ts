import express from "express";
import { Product } from "../models/Product";
const router = express.Router();

router.get("/", async (_req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;
