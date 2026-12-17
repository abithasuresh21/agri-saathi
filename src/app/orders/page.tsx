'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PackageCheck, CheckCircle2, Info } from 'lucide-react';
import type { OrderStatus } from '@/types/agri';

const STATUS_STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'requested', label: 'Demo Requested' },
  { key: 'confirmed_by_seller', label: 'Seller Confirmed' },
  { key: 'packed', label: 'Packed' },
  { key: 'dispatched', label: 'Dispatched' },
  { key: 'delivered', label: 'Delivered' },
];

function OrdersContent() {
  const { t, orders } = useAgri();
  const searchParams = useSearchParams();
  const createdId = searchParams.get('created');

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-forest-950">
          {t.marketplace.orderTrackingTitle}
        </h1>
        <Link
          href="/marketplace"
          className={buttonVariants({
            variant: 'outline',
            className: 'min-h-11 rounded-xl font-bold',
          })}
        >
          Continue Shopping
        </Link>
      </div>

      {createdId && (
        <Alert className="border-leaf-600/40 bg-leaf-100 text-forest-950 rounded-2xl">
          <CheckCircle2 className="h-5 w-5 text-leaf-600" />
          <AlertTitle className="font-bold">Demo Order Request Saved ({createdId})</AlertTitle>
          <AlertDescription className="text-sm mt-1">
            This demo request is saved locally in your browser and visible in both Farmer and Seller dashboards. Real payment and courier dispatch will run once backend integration is active.
          </AlertDescription>
        </Alert>
      )}

      <Alert className="border-border bg-cream-100 text-forest-950 rounded-2xl">
        <Info className="h-5 w-5 text-forest-800" />
        <AlertDescription className="text-xs sm:text-sm">
          Demo preview orders simulate local seller confirmation states. Switch to the Seller Dashboard to advance an order status.
        </AlertDescription>
      </Alert>

      {orders.length === 0 ? (
        <Card className="rounded-2xl bg-white">
          <CardContent className="py-12 text-center space-y-3">
            <PackageCheck className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="font-bold text-forest-950">No demo orders yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const activeIndex = STATUS_STEPS.findIndex((s) => s.key === order.status);
            return (
              <Card key={order.id} className="rounded-2xl border-border bg-white">
                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/70 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-forest-950">{order.id}</span>
                        <Badge className="bg-amber-100 text-amber-950 border-0 text-[11px]">
                          Demo Request
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {order.buyerName} · {order.deliveryAddress}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-lg font-extrabold text-forest-950">
                        {t.common.currency}
                        {order.totalInr}
                      </span>
                    </div>
                  </div>

                  {/* Step Tracker */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {STATUS_STEPS.map((step, idx) => {
                      const reached = idx <= activeIndex;
                      return (
                        <div
                          key={step.key}
                          className={`rounded-xl border p-2.5 text-center text-xs font-semibold ${
                            reached
                              ? 'border-leaf-600 bg-leaf-100 text-forest-950'
                              : 'border-border bg-cream-50 text-muted-foreground'
                          }`}
                        >
                          {step.label}
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex justify-between">
                        <span>
                          {item.productName} × {item.quantity} ({item.sellerName})
                        </span>
                        <span className="font-semibold text-forest-950">
                          {t.common.currency}
                          {item.unitPriceInr * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-12 text-sm text-muted-foreground">Loading orders...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
