"use client";

import React, { useEffect, useState } from "react";
import { Star, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch } from "@/lib/dashboard-api";

interface ReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  user: {
    email: string;
    profile?: { fullName: string } | null;
  };
  product: {
    name: string;
    slug: string;
  };
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardFetch<{ success: boolean; data: ReviewItem[] }>("/reviews")
      .then((res) => setReviews(res.data || []))
      .catch((err) =>
        toast.error(err instanceof Error ? err.message : "Failed to load reviews.")
      )
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await dashboardFetch(`/reviews/${id}`, { method: "DELETE" });
      setReviews((prev) => prev.filter((r) => r.id !== id));
      toast.success("Review deleted.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove review.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Review Moderation</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Audit customer product ratings and remove spam or policy-violating reviews.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border-light divide-y divide-border-light">
        {reviews.length === 0 ? (
          <p className="py-10 text-center text-xs text-text-muted">
            {loading ? "Loading reviews..." : "No customer reviews submitted yet."}
          </p>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="p-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-text-main">
                    {rev.user.profile?.fullName || rev.user.email}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {rev.rating}.0
                  </span>
                  <span className="text-[11px] text-text-muted">
                    on <span className="font-semibold text-text-main">{rev.product.name}</span>
                  </span>
                </div>
                <p className="text-xs text-text-muted mt-1.5">
                  {rev.comment || "No written comment provided."}
                </p>
                <p className="text-[10px] text-text-muted mt-1">
                  {new Date(rev.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(rev.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-red-600 cursor-pointer shrink-0"
                title="Remove review"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
