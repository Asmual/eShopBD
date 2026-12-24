"use client";

import React, { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface AddressItem {
  id: string;
  label: string;
  recipient: string;
  street: string;
  city: string;
  phone: string;
  isDefault: boolean;
}

export default function CustomerAddressesPage() {
  const [addresses, setAddresses] = useState<AddressItem[]>([
    {
      id: "addr-1",
      label: "Home",
      recipient: "Default Recipient",
      street: "Update your primary delivery address in Profile settings",
      city: "Dhaka",
      phone: "",
      isDefault: true,
    },
  ]);
  const [label, setLabel] = useState("Office");
  const [recipient, setRecipient] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [phone, setPhone] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient.trim() || !street.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label,
        recipient: recipient.trim(),
        street: street.trim(),
        city,
        phone,
        isDefault: prev.length === 0,
      },
    ]);
    setRecipient("");
    setStreet("");
    setPhone("");
    toast.success("Address added.");
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    toast.success("Default shipping address updated.");
  };

  const handleRemove = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Address removed.");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-bold text-text-main">Saved Addresses</h1>
        <p className="text-xs text-text-muted mt-0.5">
          Manage your home, office, and gift delivery destinations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`bg-white rounded-xl border p-4 space-y-2 ${
              addr.isDefault ? "border-brand" : "border-border-light"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-main">
                <MapPin className="w-3.5 h-3.5 text-brand" />
                {addr.label}
              </span>
              {addr.isDefault && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-light text-brand">
                  Default
                </span>
              )}
            </div>
            <div className="text-xs text-text-muted space-y-0.5">
              <p className="font-semibold text-text-main">{addr.recipient}</p>
              <p>{addr.street}</p>
              <p>{addr.city}</p>
              {addr.phone && <p>{addr.phone}</p>}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border-light text-[11px]">
              {!addr.isDefault ? (
                <button
                  type="button"
                  onClick={() => handleSetDefault(addr.id)}
                  className="font-semibold text-brand hover:underline cursor-pointer"
                >
                  Set as default
                </button>
              ) : (
                <span className="text-text-muted">Primary address</span>
              )}
              <button
                type="button"
                onClick={() => handleRemove(addr.id)}
                className="text-text-muted hover:text-red-600 cursor-pointer"
                aria-label="Delete address"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white rounded-xl border border-border-light p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Label (Home, Office)"
          className="h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
        />
        <input
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient name"
          required
          className="h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
        />
        <input
          type="text"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          placeholder="Street address"
          required
          className="sm:col-span-2 h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City / District"
          className="h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number"
          className="h-9 px-3 text-xs border border-border-light rounded-lg focus:outline-none focus:border-brand"
        />
        <button
          type="submit"
          className="sm:col-span-2 h-9 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Address</span>
        </button>
      </form>
    </div>
  );
}
