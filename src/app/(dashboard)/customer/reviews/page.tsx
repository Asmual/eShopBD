"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { dashboardFetch } from "@/lib/dashboard-api";

interface CustomerReview {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  product: { name: string; slug: string };
}

export default function CustomerReviewsPage() {
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardFetch<{ success: boolean; data: CustomerReview[] }>("/reviews/my")
      .then((res) => setReviews(res.data || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">My Reviews</h1>
        <p className="text-xs text-text-muted mt-0.5">
          View ratings and feedback you have shared on purchased products.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border-light divide-y divide-border-light">
        {reviews.length === 0 ? (
          <p className="py-10 text-center text-xs text-text-muted">
            {loading ? "Loading your reviews..." : "You have not submitted any reviews yet."}
          </p>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="p-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/products/${rev.product.slug}`}
                  className="text-xs font-bold text-text-main hover:text-brand"
                >
                  {rev.product.name}
                </Link>
                <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {rev.rating}.0
                </span>
              </div>
              <p className="text-xs text-text-muted">
                {rev.comment || "No written comment provided."}
              </p>
              <p className="text-[10px] text-text-muted">
                {new Date(rev.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
