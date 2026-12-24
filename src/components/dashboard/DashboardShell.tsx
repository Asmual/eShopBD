"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  FolderTree,
  Users,
  TicketPercent,
  Star,
  Store,
  CreditCard,
  Settings,
  User,
  MapPin,
  Heart,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Lock,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV: NavItem[] = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Users & Roles", href: "/admin/users", icon: Users },
  { label: "Coupons", href: "/admin/coupons", icon: TicketPercent },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Vendors", href: "/admin/vendors", icon: Store },
  { label: "Payouts", href: "/admin/payouts", icon: CreditCard },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

const CUSTOMER_NAV: NavItem[] = [
  { label: "Overview", href: "/customer", icon: LayoutDashboard },
  { label: "My Orders", href: "/customer/orders", icon: ShoppingBag },
  { label: "Profile", href: "/customer/profile", icon: User },
  { label: "Addresses", href: "/customer/addresses", icon: MapPin },
  { label: "Wishlist", href: "/customer/wishlist", icon: Heart },
  { label: "My Reviews", href: "/customer/reviews", icon: Star },
  { label: "Settings", href: "/customer/settings", icon: Settings },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");
  const isSellerRoute = pathname.startsWith("/seller");
  const userRole = String(
    (session?.user as { role?: string } | undefined)?.role || "CUSTOMER"
  ).toUpperCase();

  // Keep seller pages rendered cleanly without forcing admin/customer sidebar
  if (isSellerRoute) {
    return <>{children}</>;
  }

  const navItems = isAdminRoute ? ADMIN_NAV : CUSTOMER_NAV;
  const userName = session?.user?.name || (isAdminRoute ? "Administrator" : "Customer");
  const userEmail = session?.user?.email || "";

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const renderGuard = () => {
    if (isPending) {
      return (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-7 h-7 border-2 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    if (!session?.user) {
      return (
        <div className="max-w-md mx-auto my-16 bg-white border border-border-light rounded-xl p-6 text-center shadow-2xs">
          <div className="w-11 h-11 rounded-full bg-brand-light text-brand flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-text-main">Sign in required</h2>
          <p className="text-xs text-text-muted mt-1.5 mb-5">
            Please sign in with your {isAdminRoute ? "admin" : "customer"} account to access this dashboard.
          </p>
          <div className="flex items-center justify-center gap-2">
            <Link
              href={`/login?redirect=${encodeURIComponent(pathname)}`}
              className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-text-main text-xs font-semibold rounded-lg transition-colors"
            >
              Back to Store
            </Link>
          </div>
        </div>
      );
    }

    if (isAdminRoute && userRole !== "ADMIN") {
      return (
        <div className="max-w-md mx-auto my-16 bg-white border border-border-light rounded-xl p-6 text-center shadow-2xs">
          <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-text-main">Admin access required</h2>
          <p className="text-xs text-text-muted mt-1.5 mb-5">
            Your account ({userEmail}) has the <span className="font-semibold text-text-main">{userRole}</span> role and cannot open the admin console.
          </p>
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/customer"
              className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg transition-colors"
            >
              Go to My Account
            </Link>
            <Link
              href="/"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-text-main text-xs font-semibold rounded-lg transition-colors"
            >
              Storefront
            </Link>
          </div>
        </div>
      );
    }

    return children;
  };

  return (
    <div className="min-h-screen bg-brand-surface/50 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-56 bg-white border-r border-border-light flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="h-14 px-4 border-b border-border-light flex items-center justify-between shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand text-white flex items-center justify-center text-xs font-black">
              eS
            </div>
            <div>
              <span className="text-sm font-bold text-text-main leading-none block">
                eShopBD
              </span>
              <span className="text-[10px] text-text-muted font-medium">
                {isAdminRoute ? "Admin Console" : "Customer Portal"}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-text-muted hover:text-text-main cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin" || item.href === "/customer"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-light text-brand"
                    : "text-text-muted hover:bg-gray-50 hover:text-text-main"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Switcher & Sign Out */}
        <div className="p-3 border-t border-border-light space-y-1.5 shrink-0">
          {userRole === "ADMIN" && (
            <Link
              href={isAdminRoute ? "/customer" : "/admin"}
              className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-xs font-semibold text-text-main transition-colors"
            >
              <span>{isAdminRoute ? "Customer View" : "Admin Console"}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-brand" />
            </Link>
          )}
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-text-muted hover:bg-gray-50 hover:text-text-main transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Visit Storefront</span>
          </Link>
          {session?.user && (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-border-light px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-border-light text-text-muted hover:text-text-main cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-text-muted truncate">
              {isAdminRoute ? "Administration" : "Account"}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                userRole === "ADMIN"
                  ? "bg-brand-light text-brand border-brand/20"
                  : "bg-gray-100 text-text-main border-border-light"
              }`}
            >
              {userRole === "ADMIN" ? "ADMIN" : "CUSTOMER"}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-brand-light text-brand text-xs font-bold flex items-center justify-center uppercase">
                {userName.charAt(0)}
              </div>
              <div className="hidden md:block leading-tight">
                <p className="text-xs font-semibold text-text-main truncate max-w-[140px]">
                  {userName}
                </p>
                {userEmail && (
                  <p className="text-[10px] text-text-muted truncate max-w-[140px]">
                    {userEmail}
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-5">{renderGuard()}</main>
      </div>
    </div>
  );
}
