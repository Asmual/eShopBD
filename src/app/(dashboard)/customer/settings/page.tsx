"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";

export default function CustomerSettingsPage() {
  const [orderEmails, setOrderEmails] = useState(true);
  const [promoEmails, setPromoEmails] = useState(false);
  const [smsUpdates, setSmsUpdates] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Notification preferences saved.");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Account Preferences</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Control how eShopBD notifies you about orders, deliveries, and offers.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-border-light p-5 space-y-3 text-xs"
      >
        <label className="flex items-center justify-between py-1 cursor-pointer">
          <div>
            <p className="font-semibold text-text-main">Order & Shipping Emails</p>
            <p className="text-[11px] text-text-muted">
              Receive confirmation and dispatch status emails.
            </p>
          </div>
          <input
            type="checkbox"
            checked={orderEmails}
            onChange={(e) => setOrderEmails(e.target.checked)}
            className="accent-brand w-4 h-4"
          />
        </label>

        <label className="flex items-center justify-between py-1 border-t border-border-light pt-3 cursor-pointer">
          <div>
            <p className="font-semibold text-text-main">SMS Delivery Alerts</p>
            <p className="text-[11px] text-text-muted">
              Get courier arrival notifications on your phone.
            </p>
          </div>
          <input
            type="checkbox"
            checked={smsUpdates}
            onChange={(e) => setSmsUpdates(e.target.checked)}
            className="accent-brand w-4 h-4"
          />
        </label>

        <label className="flex items-center justify-between py-1 border-t border-border-light pt-3 cursor-pointer">
          <div>
            <p className="font-semibold text-text-main">Promotions & Coupons</p>
            <p className="text-[11px] text-text-muted">
              Stay updated on flash sales and exclusive discounts.
            </p>
          </div>
          <input
            type="checkbox"
            checked={promoEmails}
            onChange={(e) => setPromoEmails(e.target.checked)}
            className="accent-brand w-4 h-4"
          />
        </label>

        <div className="pt-3">
          <button
            type="submit"
            className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}
