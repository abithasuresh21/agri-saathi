'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button, buttonVariants } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { t, user, cart, cartTotalInr, placeDemoOrder } = useAgri();

  const [buyerName, setBuyerName] = useState(user?.name ?? '');
  const [buyerPhone, setBuyerPhone] = useState(user?.phone ?? '');
  const [deliveryAddress, setDeliveryAddress] = useState(
    user?.location ? `${user.location}` : ''
  );
  const [paymentMode, setPaymentMode] = useState<'demo-cod-request' | 'demo-upi-preview'>(
    'demo-cod-request'
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-forest-950">No items in cart</h1>
        <Link
          href="/marketplace"
          className={buttonVariants({ className: 'bg-forest-800 text-white' })}
        >
          Browse Marketplace
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerPhone.trim() || !deliveryAddress.trim()) {
      setError('Please fill in your full name, mobile number, and delivery address.');
      return;
    }
    setError(null);
    const created = placeDemoOrder({
      buyerName: buyerName.trim(),
      buyerPhone: buyerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      paymentMode,
      notes: notes.trim() || undefined,
    });
    router.push(`/orders?created=${encodeURIComponent(created.id)}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:text-leaf-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Cart
      </Link>

      <h1 className="text-3xl font-extrabold text-forest-950">{t.marketplace.checkoutTitle}</h1>

      <Alert className="border-amber-300 bg-harvest-100 text-forest-950 rounded-2xl">
        <ShieldAlert className="h-5 w-5 text-harvest-500" />
        <AlertTitle className="font-bold">No Live Payment Gateway Connected Yet</AlertTitle>
        <AlertDescription className="text-sm mt-1">
          {t.marketplace.demoCheckoutNotice}
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-7 rounded-2xl border-border bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-forest-950">
              Farmer Delivery & Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="chk-name">Full Name *</Label>
                  <Input
                    id="chk-name"
                    required
                    autoComplete="name"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="min-h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="chk-phone">Mobile Number *</Label>
                  <Input
                    id="chk-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="min-h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="chk-address">Village / Farm Delivery Address *</Label>
                <Textarea
                  id="chk-address"
                  rows={3}
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Door/Plot No., Village, Taluk, District, Pincode"
                  className="rounded-xl"
                />
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-forest-950">
                  Preferred Payment Method (Preview Only — Not Charged)
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="flex items-center gap-2.5 rounded-xl border border-border bg-cream-50 p-3 text-sm font-medium cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMode"
                      value="demo-cod-request"
                      checked={paymentMode === 'demo-cod-request'}
                      onChange={() => setPaymentMode('demo-cod-request')}
                    />
                    Pay at Pickup / Cash on Delivery (Demo)
                  </label>
                  <label className="flex items-center gap-2.5 rounded-xl border border-border bg-cream-50 p-3 text-sm font-medium cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMode"
                      value="demo-upi-preview"
                      checked={paymentMode === 'demo-upi-preview'}
                      onChange={() => setPaymentMode('demo-upi-preview')}
                    />
                    UPI Gateway (Preview Placeholder)
                  </label>
                </div>
              </fieldset>

              <div className="space-y-1.5">
                <Label htmlFor="chk-notes">Delivery / Pickup Notes (optional)</Label>
                <Input
                  id="chk-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call before arriving at canal gate"
                  className="min-h-12 rounded-xl"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                className="w-full min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold"
              >
                {t.marketplace.placeDemoOrder} ({t.common.currency}
                {cartTotalInr})
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 rounded-2xl border-border bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-forest-950">Items in Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between gap-3 border-b border-border/60 pb-2">
                <div>
                  <p className="font-semibold text-forest-950">{product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Qty: {quantity} × {t.common.currency}
                    {product.priceInr}
                  </p>
                </div>
                <span className="font-bold text-forest-950 shrink-0">
                  {t.common.currency}
                  {product.priceInr * quantity}
                </span>
              </div>
            ))}
            <div className="flex justify-between pt-2 text-base font-extrabold text-forest-950">
              <span>Demo Order Total</span>
              <span>
                {t.common.currency}
                {cartTotalInr}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
