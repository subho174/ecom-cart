"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import apiClient from "@/lib/axios";

export default function CartPage() {
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await apiClient.get("/api/cart");
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/api/cart/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  if (isLoading) return <p className="p-6 text-center">Loading...</p>;
  if (!cart?.length)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-4">
        <p className="text-lg text-gray-600">Your cart is empty.</p>
      </div>
    );

  const total = cart.reduce(
    (sum: number, item: any) => sum + (item.productId?.price || 0) * item.qty,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6 text-center">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item: any) => (
          <Card
            key={item._id}
            className="hover:shadow-lg transition-shadow duration-200"
          >
            <CardContent className="flex flex-col sm:flex-row items-center sm:items-start justify-between p-4 gap-4">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.productId?.image}
                  alt={item.productId?.name}
                  className="w-24 h-24 rounded-lg object-cover border"
                />
                <div>
                  <CardTitle className="text-lg">
                    {item.productId?.name}
                  </CardTitle>
                  <CardDescription className="text-gray-500 mt-1">
                    ₹{item.productId?.price}
                  </CardDescription>
                  <p className="mt-2 text-sm">Qty: {item.qty}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 sm:mt-0">
                <Button
                  variant="destructive"
                  onClick={() => deleteMutation.mutate(item._id)}
                >
                  Remove
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-6" />

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Total</h2>
        <p className="text-2xl font-bold text-primary">₹{total}</p>
      </div>

      <div className="text-center mt-8">
        <Button asChild
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white px-10"
        >
            <Link href="/checkout">
          Proceed to Checkout
            </Link>
        </Button>
      </div>
    </div>
  );
}
