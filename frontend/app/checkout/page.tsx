"use client";

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import apiClient from "@/lib/axios";

export default function CheckoutPage() {
  const { register, handleSubmit, reset } = useForm();
  const [receipt, setReceipt] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const cartRes = await apiClient.get("/api/cart");
      const res = await apiClient.post("/api/checkout", {
        cartItems: cartRes.data,
      });

      setReceipt({ ...res.data.receipt, name: data.name, email: data.email });
      reset();
    } catch (err) {
      console.error("Checkout failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border border-gray-200">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-semibold">
            Checkout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Input
                placeholder="Full Name"
                {...register("name", { required: true })}
                className="rounded-lg"
              />
            </div>
            <div>
              <Input
                placeholder="Email Address"
                type="email"
                {...register("email", { required: true })}
                className="rounded-lg"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Processing...
                </span>
              ) : (
                "Confirm & Pay"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Dialog open={!!receipt} onOpenChange={() => setReceipt(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" /> Payment Successful
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Your order has been processed successfully.
            </DialogDescription>
          </DialogHeader>

          {receipt && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <p className="font-medium">Name:</p>
                <p>{receipt.name}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-medium">Email:</p>
                <p>{receipt.email}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-medium">Total:</p>
                <p>₹{receipt.total}</p>
              </div>
              <div className="flex justify-between">
                <p className="font-medium">Timestamp:</p>
                <p>{new Date(receipt.timestamp).toLocaleString()}</p>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <Button
              onClick={() => setReceipt(null)}
              className="bg-primary text-white hover:bg-primary/90 rounded-lg"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
