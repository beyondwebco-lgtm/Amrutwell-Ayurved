"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import {
  productsCatalog,
  productFilterGroups,
  type ProductFilterGroup,
  type ProductItem,
} from "@/data/products";
import { ProductFilters } from "./ProductFilters";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";

function ProductCatalogueInner() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialFilter: ProductFilterGroup =
    initialParam &&
    productFilterGroups.includes(initialParam as ProductFilterGroup)
      ? (initialParam as ProductFilterGroup)
      : "All Products";

  const [activeFilter, setActiveFilter] =
    useState<ProductFilterGroup>(initialFilter);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const filteredProducts =
    activeFilter === "All Products"
      ? productsCatalog
      : productsCatalog.filter((item) => item.filterGroup === activeFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-forest/12 pb-6 sm:flex-row sm:items-center">
        <ProductFilters
          activeFilter={activeFilter}
          onChange={setActiveFilter}
        />
        <p className="text-sm text-charcoal/75">
          Showing{" "}
          <span className="font-semibold text-forest">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "category item" : "category items"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={setSelectedProduct}
            />
          ))}
        </AnimatePresence>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export function ProductCatalogue() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-charcoal/70">
          Loading Ayurvedic personal care range...
        </div>
      }
    >
      <ProductCatalogueInner />
    </Suspense>
  );
}
