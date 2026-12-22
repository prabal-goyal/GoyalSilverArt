"use client";

import { SearchIcon } from "lucide-react";
import { useState } from "react";

import { ProductGrid } from "@/components/product-grid";
import { Input } from "@/components/ui/input";
import type { Product, ProductCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

type Filter = "all" | ProductCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "components", label: "Components" },
  { value: "chains", label: "Silver chain" },
];

/** Full product grid with category tabs and a name search. */
export function Catalogue({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const hiddenIds = new Set(
    products
      .filter(
        (product) =>
          (filter !== "all" && product.category !== filter) ||
          !product.title.toLowerCase().includes(search)
      )
      .map((product) => product.id)
  );
  const shown = products.length - hiddenIds.size;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3.5">
        <div
          role="group"
          aria-label="Filter products"
          className="inline-flex h-10.5 items-center rounded-lg bg-[#ebe7e0] p-0.75"
        >
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => {
                setFilter(option.value);
              }}
              className={cn(
                "inline-flex h-full cursor-pointer items-center rounded-sm border border-transparent px-3.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30",
                filter === option.value && "border-border bg-card text-foreground shadow-xs"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="relative flex-[0_1_300px] max-[520px]:flex-[1_1_100%]">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            placeholder="Search, e.g. lobster"
            aria-label="Search products"
            className="pl-9"
          />
        </label>
      </div>

      <p aria-live="polite" className="mb-4.5 text-sm text-muted-foreground">
        {shown} of {products.length} products
      </p>
      <ProductGrid products={products} hiddenIds={hiddenIds} />
      {shown === 0 ? (
        <p className="p-10 text-center text-muted-foreground">
          Nothing matches. Ask us on WhatsApp, we may still be able to get it.
        </p>
      ) : null}
    </>
  );
}
