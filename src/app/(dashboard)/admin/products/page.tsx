"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Search, Trash2, ExternalLink, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch, formatBDT } from "@/lib/dashboard-api";

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  categoryName: string;
  isFeatured?: boolean;
  isMegaDeal?: boolean;
  isBestSeller?: boolean;
  image: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "100" });
      if (search.trim()) params.set("search", search.trim());
      const res = await dashboardFetch<{ success: boolean; data: AdminProduct[] }>(
        `/products?${params.toString()}`
      );
      setProducts(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handlePatch = async (id: string, body: Partial<AdminProduct>) => {
    try {
      await dashboardFetch(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...body } : p))
      );
      toast.success("Product updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    try {
      await dashboardFetch(`/products/${id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success(`Deleted "${name}".`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-text-main">Product Inventory</h1>
          <p className="text-xs text-text-muted mt-0.5">
            Adjust prices, stock counts, deal flags, and remove discontinued items.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-52 h-8 pl-8 pr-3 text-xs bg-white border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <button
            type="button"
            onClick={loadProducts}
            className="h-8 px-2.5 bg-white border border-border-light rounded-lg text-text-muted hover:text-brand cursor-pointer"
            aria-label="Refresh products"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-border-light text-[11px] font-semibold text-text-muted uppercase">
              <tr>
                <th className="py-2.5 px-4">Product</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Price</th>
                <th className="py-2.5 px-4">Stock</th>
                <th className="py-2.5 px-4">Flags</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-text-muted">
                    {loading ? "Loading products..." : "No products found."}
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/60">
                    <td className="py-2.5 px-4 max-w-xs">
                      <p className="font-semibold text-text-main truncate">{p.name}</p>
                      <p className="text-[11px] text-text-muted truncate">{p.slug}</p>
                    </td>
                    <td className="py-2.5 px-4 text-text-muted">{p.categoryName}</td>
                    <td className="py-2.5 px-4 font-bold text-text-main">
                      {formatBDT(p.price)}
                    </td>
                    <td className="py-2.5 px-4">
                      <input
                        type="number"
                        min={0}
                        defaultValue={p.stock}
                        onBlur={(e) => {
                          const next = Number(e.target.value);
                          if (next !== p.stock) handlePatch(p.id, { stock: next });
                        }}
                        className="w-16 h-7 px-2 text-xs border border-border-light rounded-md bg-gray-50 focus:outline-none focus:border-brand"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handlePatch(p.id, { isMegaDeal: !p.isMegaDeal })}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                            p.isMegaDeal
                              ? "bg-brand-light text-brand border-brand/30"
                              : "bg-gray-50 text-text-muted border-border-light"
                          }`}
                        >
                          Deal
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handlePatch(p.id, { isBestSeller: !p.isBestSeller })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                            p.isBestSeller
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-gray-50 text-text-muted border-border-light"
                          }`}
                        >
                          Best
                        </button>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={`/products/${p.slug}`}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-text-muted hover:text-brand"
                          title="View product"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-red-600 cursor-pointer"
                          title="Delete product"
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
    </div>
  );
}
