import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function CustomerWishlistPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">My Wishlist</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Keep track of products you plan to purchase later.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border-light p-10 text-center">
        <div className="w-11 h-11 rounded-full bg-brand-light text-brand flex items-center justify-center mx-auto mb-3">
          <Heart className="w-5 h-5" />
        </div>
        <h2 className="text-sm font-bold text-text-main">Manage your saved items</h2>
        <p className="text-xs text-text-muted mt-1 mb-4">
          Open the storefront wishlist to view, compare, or move saved items into your cart.
        </p>
        <Link
          href="/wishlist"
          className="inline-block px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg"
        >
          Open Wishlist
        </Link>
      </div>
    </div>
  );
}
