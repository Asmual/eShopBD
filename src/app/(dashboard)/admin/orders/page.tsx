"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Search, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch, formatBDT } from "@/lib/dashboard-api";

interface OrderRecord {
  id: string;
  orderNumber: string;
  finalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  phone: string;
  city: string;
  trackingCode: string | null;
  createdAt: string;
  user: {
    email: string;
    profile?: { fullName: string } | null;
  };
  items: Array<{ id: string; quantity: number }>;
}

const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
];

const PAYMENT_STATUSES = ["PENDING", "PAID", "FAILED", "REFUNDED"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());
      const res = await dashboardFetch<{ success: boolean; data: OrderRecord[] }>(
        `/orders?${params.toString()}`
      );
      setOrders(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load orders.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleUpdate = async (
    orderId: string,
    payload: { orderStatus?: string; paymentStatus?: string }
  ) => {
    try {
      await dashboardFetch(`/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, ...payload } : o))
      );
      toast.success("Order status updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update order.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-text-main">Order Management</h1>
          <p className="text-xs text-text-muted mt-0.5">
            Track orders, update fulfillment progress, and reconcile payment status.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOrders}
          className="px-3 py-1.5 bg-white border border-border-light rounded-lg text-xs font-semibold text-text-main hover:text-brand inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-border-light p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {["ALL", ...ORDER_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer transition-colors ${
                statusFilter === status
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-text-muted hover:text-text-main"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Order #, email, phone..."
            className="w-full md:w-56 h-8 pl-8 pr-3 text-xs bg-gray-50 border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-border-light text-[11px] font-semibold text-text-muted uppercase">
              <tr>
                <th className="py-2.5 px-4">Order</th>
                <th className="py-2.5 px-4">Customer</th>
                <th className="py-2.5 px-4">City</th>
                <th className="py-2.5 px-4">Total</th>
                <th className="py-2.5 px-4">Payment</th>
                <th className="py-2.5 px-4">Fulfillment</th>
                <th className="py-2.5 px-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-text-muted">
                    {loading ? "Loading orders..." : "No orders match the current filter."}
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/60">
                    <td className="py-3 px-4">
                      <p className="font-mono font-bold text-text-main">
                        #{order.orderNumber}
                      </p>
                      <p className="text-[11px] text-text-muted">
                        {order.items.length} line item(s)
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-text-main">
                        {order.user.profile?.fullName || "Shopper"}
                      </p>
                      <p className="text-[11px] text-text-muted">{order.user.email}</p>
                    </td>
                    <td className="py-3 px-4 text-text-muted">{order.city}</td>
                    <td className="py-3 px-4 font-bold text-text-main">
                      {formatBDT(order.finalAmount)}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={order.paymentStatus}
                        onChange={(e) =>
                          handleUpdate(order.id, { paymentStatus: e.target.value })
                        }
                        className="h-7 px-2 text-[11px] font-semibold bg-gray-50 border border-border-light rounded-md focus:outline-none focus:border-brand"
                      >
                        {PAYMENT_STATUSES.map((ps) => (
                          <option key={ps} value={ps}>
                            {ps}
                          </option>
                        ))}
                      </select>
                      <p className="text-[10px] text-text-muted mt-0.5">
                        {order.paymentMethod}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleUpdate(order.id, { orderStatus: e.target.value })
                        }
                        className="h-7 px-2 text-[11px] font-semibold bg-gray-50 border border-border-light rounded-md focus:outline-none focus:border-brand"
                      >
                        {ORDER_STATUSES.map((os) => (
                          <option key={os} value={os}>
                            {os}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-text-muted whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString()}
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
