"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow bg-white">
      <Link href="/" className="font-semibold text-lg">Vibe Commerce</Link>
      <div className="flex items-center gap-4">
        <Link href="/cart" className="flex items-center gap-1">
          <ShoppingCart size={20} />
          Cart
        </Link>
      </div>
    </nav>
  );
}
