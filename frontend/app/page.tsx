"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import ProductCard from "@/components/ProductCard";
import apiClient from "@/lib/axios";

export default function HomePage() {
  const queryClient = useQueryClient();
  const [addingId, setAddingId] = useState<string | null>(null);

  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () =>
      // (await axios.get("http://localhost:4000/api/products")).data,
      (await apiClient.get("/api/products")).data,
  });

  const addMutation = useMutation({
    mutationFn: async (productId: string) => {
      setAddingId(productId);
      await apiClient.post("/api/cart", {
        productId,
        qty: 1,
      });
    },
    onSuccess: (_, productId) => {
      toast.success("Added to cart");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setAddingId(null);
    },
    onError: () => {
      toast.error("Failed to add");
      setAddingId(null);
    },
  });

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6 text-center">
        Featured Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product: any) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={() => addMutation.mutate(product._id)}
            isAdding={addingId === product._id}
          />
        ))}
      </div>
    </div>
  );
}
