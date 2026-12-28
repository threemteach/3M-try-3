"use client";

import { useState, type ReactNode } from "react";

export default function PlanBillingFilter({arabic,periods,children}:{arabic:boolean;periods:string[];children:ReactNode}) {
  const [period,setPeriod]=useState("monthly");
  const options=[
    {value:"monthly",label:arabic?"شهري":"Monthly"},
    {value:"yearly",label:arabic?"سنوي":"Yearly"},
  ];
  const count=period==='all'?periods.length:periods.filter(value=>value===period).length;
  return (
    <div className="billing-filter" data-billing={period}>
      <div className="mb-10 flex justify-center">
        <div
          role="group"
          aria-label={arabic ? "دورة الاشتراك" : "Billing period"}
          className="liquid-glass-dock inline-flex items-center gap-1 rounded-full p-1.5"
        >
          {options.map((option) => {
            const active = period === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setPeriod(option.value)}
                className={`min-h-10 min-w-[104px] rounded-full px-6 py-2 text-sm font-bold transition-all duration-200 ${
                  active
                    ? "liquid-glass-tab text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
      <p role="status" className="sr-only">
        {arabic ? `${count} خطة` : `${count} plans`}
      </p>
      {children}
      {!count && periods.length > 0 && (
        <p className="py-12 text-center text-sm leading-7 text-[#302451]/75">
          {arabic
            ? "لا توجد خطط متاحة لهذه الدورة حاليًا."
            : "No plans are available for this billing period yet."}
        </p>
      )}
    </div>
  );
}
