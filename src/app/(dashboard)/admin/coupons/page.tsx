"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Power } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch, formatBDT } from "@/lib/dashboard-api";

interface CouponItem {
  id: string;
  code: string;
  discountPercent: number | null;
  discountAmount: number | null;
  minOrderAmount: number;
  validUntil: string;
  usedCount: number;
  usageLimit: number | null;
  isActive: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("10");
  const [minOrderAmount, setMinOrderAmount] = useState("500");
  const [validUntil, setValidUntil] = useState("");

  const loadCoupons = async () => {
    setLoading(true);
    try {
      const res = await dashboardFetch<{ success: boolean; data: CouponItem[] }>("/coupons");
      setCoupons(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load coupons.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !validUntil) return;
    try {
      await dashboardFetch("/coupons", {
        method: "POST",
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          discountPercent: Number(discountPercent) || 0,
          minOrderAmount: Number(minOrderAmount) || 0,
          validUntil,
        }),
      });
      setCode("");
      toast.success("Coupon created.");
      loadCoupons();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create coupon.");
    }
  };

  const handleToggle = async (id: string) => {
    try {
      const res = await dashboardFetch<{ data: CouponItem; message: string }>(
        `/coupons/${id}/toggle`,
        { method: "PATCH" }
      );
      setCoupons((prev) => prev.map((c) => (c.id === id ? res.data : c)));
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to toggle coupon.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await dashboardFetch(`/coupons/${id}`, { method: "DELETE" });
      setCoupons((prev) => prev.filter((c) => c.id !== id));
      toast.success("Coupon deleted.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Coupons & Discounts</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Create promo codes for campaigns, flash sales, and minimum spend offers.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="bg-white rounded-xl border border-border-light p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-3">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SAVE15"
            required
            className="w-full h-9 px-3 text-xs uppercase font-mono border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Percent (%)
          </label>
          <input
            type="number"
            min={1}
            max={90}
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
            className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Min Spend
          </label>
          <input
            type="number"
            min={0}
            value={minOrderAmount}
            onChange={(e) => setMinOrderAmount(e.target.value)}
            className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Valid Until
          </label>
          <input
            type="date"
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
            required
            className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full h-9 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create</span>
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50 border-b border-border-light text-[11px] font-semibold text-text-muted uppercase">
            <tr>
              <th className="py-2.5 px-4">Code</th>
              <th className="py-2.5 px-4">Discount</th>
              <th className="py-2.5 px-4">Min Order</th>
              <th className="py-2.5 px-4">Expires</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {coupons.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-text-muted">
                  {loading ? "Loading coupons..." : "No coupons created yet."}
                </td>
              </tr>
            ) : (
              coupons.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50/60">
                  <td className="py-3 px-4 font-mono font-bold text-text-main">{c.code}</td>
                  <td className="py-3 px-4 font-semibold text-brand">
                    {c.discountPercent ? `${c.discountPercent}% off` : formatBDT(c.discountAmount || 0)}
                  </td>
                  <td className="py-3 px-4 text-text-muted">{formatBDT(c.minOrderAmount)}</td>
                  <td className="py-3 px-4 text-text-muted">
                    {new Date(c.validUntil).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        c.isActive
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-gray-100 text-text-muted border-border-light"
                      }`}
                    >
                      {c.isActive ? "Active" : "Paused"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggle(c.id)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-text-muted hover:text-brand cursor-pointer"
                        title="Toggle active status"
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-red-600 cursor-pointer"
                        title="Delete coupon"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
