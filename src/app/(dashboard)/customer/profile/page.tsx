"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import { dashboardFetch } from "@/lib/dashboard-api";
import { useSession } from "@/lib/auth-client";

export default function CustomerProfilePage() {
  const { data: session } = useSession();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    dashboardFetch<{
      success: boolean;
      data: {
        name?: string;
        phone?: string;
        address?: string;
        city?: string;
        district?: string;
        postalCode?: string;
      };
    }>("/users/me")
      .then((res) => {
        setName(res.data.name || session?.user?.name || "");
        setPhone(res.data.phone || "");
        setAddress(res.data.address || "");
        setCity(res.data.city || "");
        setDistrict(res.data.district || "");
        setPostalCode(res.data.postalCode || "");
      })
      .catch(() => {
        setName(session?.user?.name || "");
      });
  }, [session?.user?.name]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await dashboardFetch("/users/me", {
        method: "PATCH",
        body: JSON.stringify({ name, phone, address, city, district, postalCode }),
      });
      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Profile Information</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Update your contact details and default shipping address.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-border-light p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1XXX-XXXXXX"
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Street Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House, road, block, apartment"
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Dhaka"
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              District
            </label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Dhaka"
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Postal Code
            </label>
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="1209"
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{saving ? "Saving..." : "Save Profile"}</span>
        </button>
      </form>
    </div>
  );
}
