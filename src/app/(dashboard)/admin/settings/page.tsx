"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [storeName, setStoreName] = useState("eShopBD");
  const [supportEmail, setSupportEmail] = useState("support@eshopbd.com");
  const [dhakaFee, setDhakaFee] = useState("60");
  const [outsideFee, setOutsideFee] = useState("120");
  const [codEnabled, setCodEnabled] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Store settings saved.");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Platform Settings</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Configure store identity, delivery charges, and checkout options.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-border-light p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Store Name
            </label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Support Email
            </label>
            <input
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Inside Dhaka Delivery (BDT)
            </label>
            <input
              type="number"
              value={dhakaFee}
              onChange={(e) => setDhakaFee(e.target.value)}
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-text-muted mb-1">
              Outside Dhaka Delivery (BDT)
            </label>
            <input
              type="number"
              value={outsideFee}
              onChange={(e) => setOutsideFee(e.target.value)}
              className="w-full h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-border-light space-y-2.5 text-xs">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-semibold text-text-main">Enable Cash on Delivery (COD)</span>
            <input
              type="checkbox"
              checked={codEnabled}
              onChange={(e) => setCodEnabled(e.target.checked)}
              className="accent-brand w-4 h-4"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-semibold text-text-main">Store Maintenance Mode</span>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e.target.checked)}
              className="accent-brand w-4 h-4"
            />
          </label>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
