"use client";

import { motion } from "motion/react";
import { productFilterGroups, type ProductFilterGroup } from "@/data/products";

interface ProductFiltersProps {
  activeFilter: ProductFilterGroup;
  onChange: (filter: ProductFilterGroup) => void;
}

export function ProductFilters({ activeFilter, onChange }: ProductFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter products by category"
      className="flex flex-wrap items-center gap-2.5"
    >
      {productFilterGroups.map((group) => {
        const isActive = activeFilter === group;
        return (
          <button
            key={group}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(group)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "text-white"
                : "border border-forest/20 bg-white text-forest hover:bg-botanical"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeProductFilter"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-0 -z-0 rounded-full bg-forest shadow-sm"
              />
            )}
            <span className="relative z-10">{group}</span>
          </button>
        );
      })}
    </div>
  );
}
