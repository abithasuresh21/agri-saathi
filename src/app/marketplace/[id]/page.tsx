'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { CROP_GUIDES } from '@/data/crops';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  ArrowLeft,
  Star,
  MapPin,
  Truck,
  CheckCircle2,
  ShoppingCart,
  Minus,
  Plus,
  Sprout,
  MessageSquarePlus,
  Check,
} from 'lucide-react';

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const { language, t, products, user, addToCart, addEnquiry } = useAgri();
  const product = products.find((p) => p.id === params?.id || p.slug === params?.id);

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-forest-950">Product not found</h1>
        <p className="text-sm text-muted-foreground">
          This listing may have been removed or updated by the seller.
        </p>
        <Link
          href="/marketplace"
          className={buttonVariants({ className: 'bg-forest-800 text-white' })}
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const displayName = language === 'ta' ? product.nameTa : product.name;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryMsg.trim()) return;
    addEnquiry({
      productId: product.id,
      productName: product.name,
      buyerName: user?.name ?? 'Visiting Farmer',
      buyerLocation: user?.location ?? 'Tamil Nadu',
      message: enquiryMsg.trim(),
    });
    setEnquiryMsg('');
    setEnquirySent(true);
  };

  const matchedCropGuide = CROP_GUIDES.find((c) =>
    product.suitableCrops.some((sc) => c.name.toLowerCase().includes(sc.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <Link
        href="/marketplace"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:text-leaf-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Link>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Image */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-cream-100 shadow-xs">
            <Image
              src={product.image}
              alt={displayName}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {product.isNaturalInput && (
                <Badge className="bg-forest-800 text-white border-0">Natural Farm Input</Badge>
              )}
              <Badge variant="secondary" className="capitalize">
                {product.category.replace('-', ' ')}
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-md bg-leaf-100 px-2 py-0.5 text-xs font-bold text-forest-900">
                <Star className="h-3.5 w-3.5 fill-harvest-500 text-harvest-500" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">{displayName}</h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold text-forest-950">
                    {t.common.currency}
                    {product.priceInr}
                  </span>
                  {product.mrpInr && product.mrpInr > product.priceInr && (
                    <span className="text-base text-muted-foreground line-through">
                      {t.common.currency}
                      {product.mrpInr}
                    </span>
                  )}
                  <span className="text-sm font-medium text-muted-foreground">/ {product.unit}</span>
                </div>
                <p className="text-xs font-semibold text-leaf-600 mt-1">
                  {product.stockCount > 0
                    ? `${t.home.inStock} · ${product.stockCount} units available`
                    : t.marketplace.outOfStock}
                </p>
              </div>

              <div className="text-xs space-y-1 text-right">
                <p className="font-bold text-forest-900 inline-flex items-center gap-1">
                  {product.sellerVerified && <CheckCircle2 className="h-4 w-4 text-leaf-600" />}
                  {product.sellerName}
                </p>
                <p className="text-muted-foreground flex items-center justify-end gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {product.location}
                </p>
                <p className="text-muted-foreground flex items-center justify-end gap-1">
                  <Truck className="h-3.5 w-3.5" />
                  {product.deliveryEstimate}
                </p>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-border/70">
              <div className="inline-flex items-center justify-between rounded-xl border border-border bg-cream-50 px-2 min-h-12 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-forest-900 hover:text-leaf-600"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-base font-bold text-forest-950">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stockCount || 1, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-forest-900 hover:text-leaf-600"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                type="button"
                onClick={handleAdd}
                disabled={product.stockCount <= 0}
                className="flex-1 min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold"
              >
                {added ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    {t.marketplace.addedToCart}
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t.marketplace.addToCart} ({t.common.currency}
                    {product.priceInr * qty})
                  </>
                )}
              </Button>

              <Link
                href="/cart"
                className={buttonVariants({
                  variant: 'outline',
                  className: 'min-h-12 rounded-xl font-bold',
                })}
              >
                Go to {t.nav.cart}
              </Link>
            </div>
          </div>

          {/* Agronomic Details */}
          <div className="grid gap-4 sm:grid-cols-2">
            {product.activeIngredients && (
              <Card className="rounded-2xl border-border bg-cream-50">
                <CardContent className="p-4 space-y-1">
                  <h2 className="text-xs font-bold uppercase text-forest-900">
                    Composition / Specs
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {product.activeIngredients}
                  </p>
                </CardContent>
              </Card>
            )}
            {product.usageTip && (
              <Card className="rounded-2xl border-border bg-leaf-100/50">
                <CardContent className="p-4 space-y-1">
                  <h2 className="text-xs font-bold uppercase text-forest-900">Field Usage Tip</h2>
                  <p className="text-xs text-forest-950 leading-relaxed">{product.usageTip}</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-forest-950">Suitable Crops:</span>
              {product.suitableCrops.map((crop) => (
                <Badge key={crop} variant="secondary" className="text-xs">
                  {crop}
                </Badge>
              ))}
            </div>
            {matchedCropGuide && (
              <Link
                href={`/crop-guide?crop=${matchedCropGuide.id}`}
                className={buttonVariants({
                  variant: 'outline',
                  className: 'min-h-10 rounded-xl text-xs font-bold',
                })}
              >
                <Sprout className="mr-1.5 h-4 w-4 text-leaf-600" />
                Open {matchedCropGuide.name} Crop Journey
              </Link>
            )}
          </div>

          {/* Ask Seller / Buyer Enquiry */}
          <Card className="rounded-2xl border-border bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-bold text-forest-950 flex items-center gap-2">
                <MessageSquarePlus className="h-4 w-4 text-leaf-600" />
                Ask Seller About Bulk Pricing or Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEnquiry} className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="buyer-enquiry">Your Question for {product.sellerName}</Label>
                  <Textarea
                    id="buyer-enquiry"
                    rows={2}
                    value={enquiryMsg}
                    onChange={(e) => setEnquiryMsg(e.target.value)}
                    placeholder="Ask about tractor-load rates, batch freshness, or local pickup..."
                    className="rounded-xl"
                  />
                </div>
                {enquirySent && (
                  <p role="status" className="text-xs font-bold text-leaf-600">
                    Enquiry sent! View it anytime in the Seller Dashboard enquiries tab.
                  </p>
                )}
                <Button
                  type="submit"
                  variant="outline"
                  className="min-h-11 rounded-xl text-xs font-bold"
                >
                  Send Enquiry to Seller
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">Loading product details...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
