"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch } from "@/lib/dashboard-api";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  productCount?: number;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await dashboardFetch<{ success: boolean; data: CategoryItem[] }>(
        "/categories"
      );
      setCategories(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await dashboardFetch("/categories", {
        method: "POST",
        body: JSON.stringify({ name: name.trim(), description: description.trim() }),
      });
      setName("");
      setDescription("");
      toast.success("Category created.");
      loadCategories();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create category.");
    }
  };

  const handleDelete = async (id: string, catName: string) => {
    try {
      await dashboardFetch(`/categories/${id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((c) => c.id !== id));
      toast.success(`Removed "${catName}".`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Cannot delete category in use.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Categories</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Organize storefront departments and product taxonomy.
        </p>
      </div>

      {/* Add Category Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white rounded-xl border border-border-light p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-4">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Category Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Home Appliances"
            required
            className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-6">
          <label className="block text-[11px] font-semibold text-text-muted mb-1">
            Short Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional summary shown in category listings"
            className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full h-9 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Categories Table */}
      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50 border-b border-border-light text-[11px] font-semibold text-text-muted uppercase">
            <tr>
              <th className="py-2.5 px-4">Name</th>
              <th className="py-2.5 px-4">Slug</th>
              <th className="py-2.5 px-4">Products</th>
              <th className="py-2.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-text-muted">
                  {loading ? "Loading categories..." : "No categories created yet."}
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50/60">
                  <td className="py-3 px-4 font-semibold text-text-main">{cat.name}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-text-muted">
                    {cat.slug}
                  </td>
                  <td className="py-3 px-4 font-semibold text-text-main">
                    {cat.productCount ?? 0}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-red-600 cursor-pointer"
                      title="Delete category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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
