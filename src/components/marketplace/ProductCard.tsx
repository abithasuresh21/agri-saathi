'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAgri } from '@/context/AgriContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, CheckCircle2, ShoppingCart, Check } from 'lucide-react';
import type { Product } from '@/types/agri';

export function ProductCard({ product }: { product: Product }) {
  const { language, t, addToCart } = useAgri();
  const [justAdded, setJustAdded] = useState(false);

  const displayName = language === 'ta' ? product.nameTa : product.name;
  const discountPercent =
    product.mrpInr && product.mrpInr > product.priceInr
      ? Math.round(((product.mrpInr - product.priceInr) / product.mrpInr) * 100)
      : 0;

  const handleAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Card className="agri-card-hover group flex flex-col overflow-hidden rounded-2xl border-border bg-white shadow-sm">
      <Link
        href={`/marketplace/${product.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-cream-100"
      >
        <Image
          src={product.image}
          alt={displayName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.isNaturalInput && (
            <Badge className="bg-forest-800/90 text-white border-0 text-[11px] font-semibold">
              Natural Input
            </Badge>
          )}
          {discountPercent > 0 && (
            <Badge className="bg-harvest-500 text-white border-0 text-[11px] font-bold">
              {discountPercent}% OFF
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="flex flex-1 flex-col p-4 gap-2.5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-medium text-forest-800 truncate">
            {product.sellerVerified && (
              <CheckCircle2 className="h-3.5 w-3.5 text-leaf-600 shrink-0" />
            )}
            <span className="truncate">{product.sellerName}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-leaf-100 px-1.5 py-0.5 font-bold text-forest-900 shrink-0">
            <Star className="h-3 w-3 fill-harvest-500 text-harvest-500" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link href={`/marketplace/${product.id}`} className="block">
          <h3 className="text-base font-bold text-forest-950 leading-snug line-clamp-2 group-hover:text-leaf-600 transition-colors">
            {displayName}
          </h3>
        </Link>

        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-leaf-600 shrink-0" />
          <span className="truncate">{product.location}</span>
          <span>·</span>
          <span className="shrink-0">{product.unit}</span>
        </div>

        <div className="mt-auto pt-2 border-t border-border/60 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-forest-900">
                {t.common.currency}
                {product.priceInr}
              </span>
              {product.mrpInr && product.mrpInr > product.priceInr && (
                <span className="text-xs text-muted-foreground line-through">
                  {t.common.currency}
                  {product.mrpInr}
                </span>
              )}
            </div>
            <span className="block text-[11px] font-medium text-leaf-600">
              {product.stockCount > 0 ? `${t.home.inStock} (${product.stockCount})` : t.marketplace.outOfStock}
            </span>
          </div>

          <Button
            type="button"
            onClick={handleAdd}
            disabled={product.stockCount <= 0}
            className={`min-h-11 rounded-xl px-4 text-xs sm:text-sm font-bold transition ${
              justAdded
                ? 'bg-leaf-600 hover:bg-leaf-600 text-white'
                : 'bg-forest-800 hover:bg-forest-900 text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="mr-1.5 h-4 w-4" />
                {t.marketplace.addedToCart}
              </>
            ) : (
              <>
                <ShoppingCart className="mr-1.5 h-4 w-4" />
                {t.home.addToCart}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
