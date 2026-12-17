'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import type { ProductCategory } from '@/types/agri';

const CATEGORY_TABS: { value: 'all' | ProductCategory; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'natural-fertilizers', label: 'Natural Fertilizers' },
  { value: 'pest-management', label: 'Pest Management' },
  { value: 'biofertilizers', label: 'Biofertilizers' },
  { value: 'seeds', label: 'Seeds' },
  { value: 'equipment', label: 'Equipment' },
];

function MarketplaceContent() {
  const { t, products } = useAgri();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as 'all' | ProductCategory) ?? 'all';
  const initialQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<'all' | ProductCategory>(initialCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameTa.includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sellerName.toLowerCase().includes(q) ||
        p.suitableCrops.some((c) => c.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceInr - a.priceInr);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, category, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="space-y-2 max-w-3xl">
        <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
          <ShoppingBag className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
          Verified FPOs & Local Agri Sellers
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-950">
          {t.marketplace.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">{t.marketplace.subtitle}</p>
      </div>

      {/* Filter Toolbar */}
      <Card className="rounded-2xl border-border bg-white">
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <label htmlFor="mkt-search" className="sr-only">
                {t.marketplace.searchPlaceholder}
              </label>
              <Input
                id="mkt-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.marketplace.searchPlaceholder}
                className="min-h-12 pl-10 rounded-xl"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
              <label htmlFor="mkt-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="mkt-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="min-h-12 rounded-xl border border-input bg-white px-3 text-sm font-semibold text-forest-950"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => (
              <Button
                key={tab.value}
                type="button"
                variant={category === tab.value ? 'default' : 'outline'}
                onClick={() => setCategory(tab.value)}
                className={`min-h-10 rounded-xl text-xs sm:text-sm font-semibold ${
                  category === tab.value ? 'bg-forest-800 text-white' : ''
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <Card className="rounded-2xl border-border bg-white">
          <CardContent className="py-12 text-center space-y-3">
            <p className="font-bold text-forest-950">{t.common.noResults}</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
            >
              {t.common.resetFilters}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">Loading marketplace...</div>}>
      <MarketplaceContent />
    </Suspense>
  );
}
