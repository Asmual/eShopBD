"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Users,
  Package,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  FolderTree,
  TicketPercent,
  RefreshCw,
} from "lucide-react";
import { dashboardFetch, formatBDT } from "@/lib/dashboard-api";

interface AdminOverviewData {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    pendingOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;
    totalUsers: number;
    totalProducts: number;
    lowStockCount: number;
    totalCategories: number;
    activeCoupons: number;
    totalReviews: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    itemsCount: number;
    finalAmount: number;
    paymentMethod: string;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
  }>;
  recentUsers: Array<{
    id: string;
    name: string;
    email: string;
    role: string | null;
    emailVerified: boolean;
    createdAt: string;
  }>;
  lowStockProducts: Array<{
    id: string;
    name: string;
    slug: string;
    stock: number;
    price: number;
    category: { name: string };
  }>;
}

const ORDER_STATUS_BADGE: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  CONFIRMED: "bg-blue-50 text-blue-700 border-blue-200",
  PROCESSING: "bg-indigo-50 text-indigo-700 border-indigo-200",
  SHIPPED: "bg-purple-50 text-purple-700 border-purple-200",
  DELIVERED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CANCELLED: "bg-red-50 text-red-700 border-red-200",
  RETURNED: "bg-gray-100 text-gray-700 border-gray-200",
};

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dashboardFetch<{ success: boolean; data: AdminOverviewData }>(
        "/dashboard/admin/overview"
      );
      setData(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load live metrics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const kpis = data?.kpis;

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-text-main">Admin Overview</h1>
          <p className="text-xs text-text-muted mt-0.5">
            Monitor store sales, orders, inventory, customers, and promotions in one place.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadOverview}
            disabled={loading}
            className="px-3 py-1.5 bg-white border border-border-light text-text-main hover:text-brand text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <Link
            href="/admin/orders"
            className="px-3 py-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Manage Orders</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-2.5 text-xs flex items-center justify-between gap-2">
          <span>{error} Ensure the backend server is deployed with the updated dashboard API.</span>
        </div>
      )}

      {/* Primary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border border-border-light p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">
              Total Revenue
            </span>
            <TrendingUp className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? formatBDT(kpis.totalRevenue) : "—"}
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            {kpis ? `${kpis.deliveredOrders} delivered orders` : "Awaiting data"}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-light p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">
              Orders
            </span>
            <ShoppingBag className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.totalOrders : "—"}
          </p>
          <p className="text-[11px] text-amber-700 font-medium mt-0.5">
            {kpis ? `${kpis.pendingOrders} pending review` : "Awaiting data"}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-light p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">
              Customers & Users
            </span>
            <Users className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.totalUsers : "—"}
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            {kpis ? `${kpis.totalReviews} customer reviews` : "Registered accounts"}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-light p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">
              Catalog Products
            </span>
            <Package className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.totalProducts : "—"}
          </p>
          <p className="text-[11px] text-red-600 font-medium mt-0.5">
            {kpis ? `${kpis.lowStockCount} low stock items` : "Inventory status"}
          </p>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { label: "Categories", value: kpis?.totalCategories, href: "/admin/categories", icon: FolderTree },
          { label: "Active Coupons", value: kpis?.activeCoupons, href: "/admin/coupons", icon: TicketPercent },
          { label: "User Roles", value: kpis?.totalUsers, href: "/admin/users", icon: Users },
          { label: "Low Stock", value: kpis?.lowStockCount, href: "/admin/products", icon: AlertTriangle },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="bg-white border border-border-light hover:border-brand/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Icon className="w-4 h-4 text-brand shrink-0" />
                <span className="text-xs font-semibold text-text-main truncate">
                  {item.label}
                </span>
              </div>
              <span className="text-xs font-bold text-text-muted">
                {item.value ?? "→"}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Orders */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-border-light p-4">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border-light">
            <h2 className="text-sm font-bold text-text-main">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-0.5"
            >
              <span>View all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!data?.recentOrders?.length ? (
            <p className="text-xs text-text-muted py-8 text-center">
              {loading ? "Loading recent orders..." : "No orders found yet."}
            </p>
          ) : (
            <div className="divide-y divide-border-light">
              {data.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-text-main">
                        #{order.orderNumber}
                      </span>
                      <span className="text-text-muted truncate">{order.customerName}</span>
                    </div>
                    <p className="text-[11px] text-text-muted mt-0.5">
                      {order.itemsCount} items • {order.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-text-main">
                      {formatBDT(order.finalAmount)}
                    </p>
                    <span
                      className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        ORDER_STATUS_BADGE[order.orderStatus] ||
                        "bg-gray-100 text-gray-700 border-gray-200"
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alert & Recent Users */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-border-light p-4">
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border-light">
              <h2 className="text-sm font-bold text-text-main">Low Stock Alerts</h2>
              <Link
                href="/admin/products"
                className="text-xs font-semibold text-brand hover:underline"
              >
                Inventory
              </Link>
            </div>
            {!data?.lowStockProducts?.length ? (
              <p className="text-xs text-text-muted py-4 text-center">
                {loading ? "Checking stock..." : "All products are well stocked."}
              </p>
            ) : (
              <div className="space-y-2">
                {data.lowStockProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 text-xs py-1"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-text-main truncate">{p.name}</p>
                      <p className="text-[11px] text-text-muted">{p.category.name}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        p.stock === 0
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {p.stock} left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-border-light p-4">
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border-light">
              <h2 className="text-sm font-bold text-text-main">New Users</h2>
              <Link
                href="/admin/users"
                className="text-xs font-semibold text-brand hover:underline"
              >
                Manage roles
              </Link>
            </div>
            {!data?.recentUsers?.length ? (
              <p className="text-xs text-text-muted py-4 text-center">
                {loading ? "Loading users..." : "No registered users found."}
              </p>
            ) : (
              <div className="space-y-2">
                {data.recentUsers.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between gap-2 text-xs py-1"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-text-main truncate">{u.name}</p>
                      <p className="text-[11px] text-text-muted truncate">{u.email}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-text-main shrink-0">
                      {(u.role || "CUSTOMER").toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
