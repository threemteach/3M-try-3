"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

type ExpandableFeaturesProps = {
  features: string[];
  arabic: boolean;
  variant: "plans" | "themes";
  initialCount?: number;
};

export default function ExpandableFeatures({
  features,
  arabic,
  variant,
  initialCount = 4,
}: ExpandableFeaturesProps) {
  const [expanded, setExpanded] = useState(false);

  const cleanFeatures = features.filter((feature) => feature.trim());
  if (!cleanFeatures.length) return null;

  const hasMore = cleanFeatures.length > initialCount;
  const visibleFeatures = expanded ? cleanFeatures : cleanFeatures.slice(0, initialCount);
  const remainingCount = cleanFeatures.length - initialCount;

  const isPlans = variant === "plans";

  return (
    <div className={isPlans ? "mb-7" : "relative z-10 mb-5 text-start"}>
      <ul className={isPlans ? "space-y-3" : "space-y-2.5"}>
        {visibleFeatures.map((feature, i) => (
          <li
            key={i}
            className={`flex items-center gap-2.5 text-sm font-semibold leading-6 ${
              isPlans ? "text-[#302451]" : "text-white"
            }`}
          >
            <Check
              className={`h-4 w-4 shrink-0 ${isPlans ? "text-[#302451]" : "text-white"}`}
              strokeWidth={2.2}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {hasMore && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors ${
            isPlans
              ? "bg-[#302451]/[0.06] text-[#302451] hover:bg-[#302451]/[0.12]"
              : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          <span>
            {expanded
              ? arabic
                ? "عرض أقل"
                : "Show less"
              : arabic
                ? `عرض المزيد (+${remainingCount})`
                : `Show more (+${remainingCount})`}
          </span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
