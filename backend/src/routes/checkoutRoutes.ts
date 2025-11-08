import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { cartItems } = req.body;

  const total = cartItems.reduce(
    (acc: number, item: any) => acc + item.productId.price * item.qty,
    0
  );
  res.json({
    receipt: {
      total,
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
