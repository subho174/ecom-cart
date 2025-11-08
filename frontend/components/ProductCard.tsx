"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ProductCard({
  product,
  onAddToCart,
  isAdding,
}: {
  product: any;
  onAddToCart: () => void;
  isAdding?: boolean;
}) {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
      <div className="aspect-square relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col h-full">
        <h2 className="text-lg font-medium line-clamp-1">{product.name}</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="text-lg font-semibold mt-2">₹{product.price}</p>

        <Button
          onClick={onAddToCart}
          disabled={isAdding}
          className="mt-3 w-full bg-black text-white hover:bg-neutral-800"
        >
          {isAdding ? "Adding..." : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
