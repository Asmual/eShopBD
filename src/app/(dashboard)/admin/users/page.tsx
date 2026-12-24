"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Search, ShieldCheck, UserCheck } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch } from "@/lib/dashboard-api";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  role: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (roleFilter !== "ALL") params.set("role", roleFilter);
      if (search.trim()) params.set("search", search.trim());
      const res = await dashboardFetch<{ success: boolean; data: UserRecord[] }>(
        `/users?${params.toString()}`
      );
      setUsers(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [roleFilter, search]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleRoleChange = async (userId: string, nextRole: "ADMIN" | "CUSTOMER") => {
    try {
      await dashboardFetch(`/users/${userId}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: nextRole }),
      });
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: nextRole } : u))
      );
      toast.success(`Role updated to ${nextRole}.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update role.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Users & Role Management</h1>
        <p className="text-xs text-text-muted mt-0.5">
          View registered accounts and control ADMIN or CUSTOMER access permissions.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border-light p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {["ALL", "ADMIN", "CUSTOMER"].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                roleFilter === role
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-text-muted hover:text-text-main"
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or email..."
            className="w-full sm:w-56 h-8 pl-8 pr-3 text-xs bg-gray-50 border border-border-light rounded-lg focus:outline-none focus:border-brand"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-border-light text-[11px] font-semibold text-text-muted uppercase">
              <tr>
                <th className="py-2.5 px-4">User</th>
                <th className="py-2.5 px-4">Verification</th>
                <th className="py-2.5 px-4">Current Role</th>
                <th className="py-2.5 px-4">Joined</th>
                <th className="py-2.5 px-4 text-right">Change Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-text-muted">
                    {loading ? "Loading users..." : "No users found."}
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/60">
                    <td className="py-3 px-4">
                      <p className="font-semibold text-text-main">{user.name}</p>
                      <p className="text-[11px] text-text-muted">{user.email}</p>
                    </td>
                    <td className="py-3 px-4">
                      {user.emailVerified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <UserCheck className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="text-[11px] text-text-muted">Unverified</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          user.role === "ADMIN"
                            ? "bg-brand-light text-brand border-brand/20"
                            : "bg-gray-100 text-text-main border-border-light"
                        }`}
                      >
                        {user.role === "ADMIN" && <ShieldCheck className="w-3 h-3" />}
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-text-muted">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <select
                        value={user.role === "ADMIN" ? "ADMIN" : "CUSTOMER"}
                        onChange={(e) =>
                          handleRoleChange(user.id, e.target.value as "ADMIN" | "CUSTOMER")
                        }
                        className="h-7 px-2 text-[11px] font-semibold bg-gray-50 border border-border-light rounded-md focus:outline-none focus:border-brand"
                      >
                        <option value="CUSTOMER">CUSTOMER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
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
