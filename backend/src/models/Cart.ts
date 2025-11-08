import mongoose, { Schema, model } from "mongoose";

export interface ICartItem {
  productId: mongoose.Types.ObjectId;
  qty: number;
}

const cartSchema = new Schema<ICartItem>({
  productId: { type: Schema.Types.ObjectId, ref: "Product" },
  qty: { type: Number, required: true },
});

export const Cart = model<ICartItem>("Cart", cartSchema);
