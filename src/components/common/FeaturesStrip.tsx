import React from "react";
import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

interface FeatureItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "free-shipping",
    icon: Truck,
    title: "Fast Nationwide Delivery",
    subtitle: "Free inside Dhaka over ৳2,500",
  },
  {
    id: "easy-returns",
    icon: RotateCcw,
    title: "7-Day Easy Returns",
    subtitle: "Hassle-free pickup & refund",
  },
  {
    id: "secure-payment",
    icon: ShieldCheck,
    title: "Secure Checkout",
    subtitle: "COD, bKash, Nagad & cards",
  },
  {
    id: "customer-support",
    icon: Headphones,
    title: "Dedicated Support",
    subtitle: "Daily help via phone & email",
  },
];

export default function FeaturesStrip() {
  return (
    <section aria-label="Customer Benefits and Trust Services" className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
        <div className="bg-brand-surface/70 border border-border-light rounded-xl shadow-2xs overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border-light">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="flex items-center gap-3 px-3.5 sm:px-5 py-3 sm:py-3.5 transition-colors hover:bg-white/80"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-light flex items-center justify-center shrink-0 text-brand">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.1]" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-text-main leading-snug truncate">
                      {feature.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-text-muted mt-0.5 truncate">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
