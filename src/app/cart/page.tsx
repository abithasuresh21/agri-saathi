'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAgri } from '@/context/AgriContext';
import { Card, CardContent } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { language, t, cart, cartTotalInr, updateCartQuantity, removeFromCart } = useAgri();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-leaf-100 text-forest-800">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-forest-950">Your farm cart is empty</h1>
        <p className="text-sm text-muted-foreground">
          Browse vermicompost, cold-pressed neem inputs, seeds, and equipment from verified sellers.
        </p>
        <Link
          href="/marketplace"
          className={buttonVariants({
            className: 'min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold px-6',
          })}
        >
          Explore Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-950">{t.nav.cart}</h1>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-3">
          {cart.map(({ product, quantity }) => (
            <Card key={product.id} className="rounded-2xl border-border bg-white">
              <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-cream-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <Link
                    href={`/marketplace/${product.id}`}
                    className="text-base font-bold text-forest-950 hover:text-leaf-600 line-clamp-1"
                  >
                    {language === 'ta' ? product.nameTa : product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {product.sellerName} · {product.unit}
                  </p>
                  <p className="text-sm font-extrabold text-forest-900">
                    {t.common.currency}
                    {product.priceInr} each
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-xl border border-border bg-cream-50">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(product.id, quantity - 1)}
                      aria-label={`Decrease quantity for ${product.name}`}
                      className="p-2.5 text-forest-900"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-3 text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity for ${product.name}`}
                      className="p-2.5 text-forest-900"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="text-right min-w-20">
                    <p className="text-base font-extrabold text-forest-950">
                      {t.common.currency}
                      {product.priceInr * quantity}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="p-2 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-4 rounded-2xl border-border bg-white">
          <CardContent className="p-5 space-y-4">
            <h2 className="text-lg font-extrabold text-forest-950">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Items Subtotal</span>
                <span className="font-bold">
                  {t.common.currency}
                  {cartTotalInr}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Local Dispatch</span>
                <span className="font-semibold text-leaf-600">Calculated by Seller</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between text-base font-extrabold text-forest-950">
                <span>Estimated Total</span>
                <span>
                  {t.common.currency}
                  {cartTotalInr}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className={buttonVariants({
                className: 'w-full min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold',
              })}
            >
              Continue to Demo Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
