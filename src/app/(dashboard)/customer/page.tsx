"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Truck,
  Heart,
  Star,
  MapPin,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { dashboardFetch, formatBDT } from "@/lib/dashboard-api";

interface CustomerOverview {
  kpis: {
    totalOrders: number;
    activeOrders: number;
    deliveredOrders: number;
    totalSpent: number;
    wishlistCount: number;
    reviewsCount: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    orderStatus: string;
    finalAmount: number;
    createdAt: string;
    items: Array<{ id: string; product: { name: string } }>;
  }>;
  profile: {
    fullName: string;
    address: string | null;
    city: string | null;
    district: string | null;
  } | null;
}

export default function CustomerOverviewPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<CustomerOverview | null>(null);
  const [loading, setLoading] = useState(true);

  const loadOverview = async () => {
    setLoading(true);
    try {
      const res = await dashboardFetch<{ success: boolean; data: CustomerOverview }>(
        "/dashboard/customer/overview"
      );
      setData(res.data);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const userName = session?.user?.name || data?.profile?.fullName || "Customer";
  const userEmail = session?.user?.email || "";
  const kpis = data?.kpis;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-border-light p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-brand-light text-brand font-bold text-base flex items-center justify-center uppercase">
            {userName.charAt(0)}
          </div>
          <div>
            <h1 className="text-base font-bold text-text-main">Welcome back, {userName}</h1>
            <p className="text-xs text-text-muted">{userEmail}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadOverview}
            className="px-3 py-1.5 bg-white border border-border-light rounded-lg text-xs font-semibold text-text-main hover:text-brand inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <Link
            href="/customer/orders"
            className="px-3 py-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>My Orders</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          href="/customer/orders"
          className="bg-white rounded-xl border border-border-light p-3.5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">Orders</span>
            <ShoppingBag className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.totalOrders : 0}
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            {kpis ? `${kpis.deliveredOrders} delivered` : "Total placed"}
          </p>
        </Link>

        <Link
          href="/track-order"
          className="bg-white rounded-xl border border-border-light p-3.5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">Active</span>
            <Truck className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.activeOrders : 0}
          </p>
          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">In progress</p>
        </Link>

        <Link
          href="/customer/wishlist"
          className="bg-white rounded-xl border border-border-light p-3.5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">Wishlist</span>
            <Heart className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? kpis.wishlistCount : 0}
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">Saved items</p>
        </Link>

        <Link
          href="/customer/reviews"
          className="bg-white rounded-xl border border-border-light p-3.5 hover:border-brand/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-text-muted uppercase">Spent</span>
            <Star className="w-4 h-4 text-brand" />
          </div>
          <p className="text-xl font-bold text-text-main mt-1">
            {kpis ? formatBDT(kpis.totalSpent) : formatBDT(0)}
          </p>
          <p className="text-[11px] text-text-muted mt-0.5">
            {kpis ? `${kpis.reviewsCount} reviews written` : "Lifetime value"}
          </p>
        </Link>
      </div>

      {/* Recent Orders & Default Address */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-white rounded-xl border border-border-light p-4">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border-light">
            <h2 className="text-sm font-bold text-text-main">Recent Orders</h2>
            <Link
              href="/customer/orders"
              className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-0.5"
            >
              <span>View all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {!data?.recentOrders?.length ? (
            <div className="py-8 text-center">
              <p className="text-xs text-text-muted mb-3">
                {loading ? "Loading orders..." : "You have not placed any orders yet."}
              </p>
              <Link
                href="/products"
                className="inline-block px-3.5 py-1.5 bg-brand text-white text-xs font-semibold rounded-lg hover:bg-brand-hover"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border-light">
              {data.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-mono font-bold text-text-main">
                      #{order.orderNumber}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {order.items[0]?.product?.name || `${order.items.length} item(s)`}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-text-main">
                      {formatBDT(order.finalAmount)}
                    </p>
                    <span className="text-[10px] font-bold text-brand">
                      {order.orderStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-white rounded-xl border border-border-light p-4">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border-light">
            <h2 className="text-sm font-bold text-text-main flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand" />
              <span>Default Address</span>
            </h2>
            <Link
              href="/customer/profile"
              className="text-xs font-semibold text-brand hover:underline"
            >
              Edit
            </Link>
          </div>
          {data?.profile?.address ? (
            <div className="text-xs text-text-muted space-y-1">
              <p className="font-semibold text-text-main">{data.profile.fullName}</p>
              <p>{data.profile.address}</p>
              <p>
                {[data.profile.city, data.profile.district].filter(Boolean).join(", ")}
              </p>
            </div>
          ) : (
            <p className="text-xs text-text-muted">
              No delivery address saved yet. Update your profile for faster checkout.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
