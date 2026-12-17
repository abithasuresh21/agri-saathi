'use client';

import React, { useState } from 'react';
import { useAgri } from '@/context/AgriContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sprout, Store, ShieldCheck } from 'lucide-react';
import type { UserRole } from '@/types/agri';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const { user, loginAsRole, logout } = useAgri();
  const [role, setRole] = useState<UserRole>(user?.role ?? 'buyer');
  const [name, setName] = useState(user?.name ?? 'Senthil Kumar');
  const [phone, setPhone] = useState(user?.phone ?? '+91 98422 10455');
  const [location, setLocation] = useState(user?.location ?? 'Thanjavur, Tamil Nadu');
  const [storeName, setStoreName] = useState(user?.storeName ?? 'Cauvery Green Organics FPO');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !location.trim()) {
      setError('Please enter your name, mobile number, and location.');
      return;
    }
    setError(null);
    loginAsRole(role, {
      name: name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      storeName: role === 'seller' ? storeName.trim() || 'Local Agri Store' : undefined,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-forest-900">
            AGRI SAATHI Account Access
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Choose Farmer (Buyer) or Agri Seller account. Preview session stored locally until Supabase Auth is connected.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-forest-900">Select Account Type</legend>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setRole('buyer');
                  setName('Senthil Kumar');
                }}
                className={`touch-target flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 p-3 text-sm font-semibold transition ${
                  role === 'buyer'
                    ? 'border-forest-800 bg-leaf-100 text-forest-900'
                    : 'border-border bg-cream-50 text-muted-foreground hover:border-leaf-500'
                }`}
              >
                <Sprout className="h-5 w-5 text-leaf-600" />
                Farmer / Buyer
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole('seller');
                  setName('Anandhan');
                }}
                className={`touch-target flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 p-3 text-sm font-semibold transition ${
                  role === 'seller'
                    ? 'border-forest-800 bg-leaf-100 text-forest-900'
                    : 'border-border bg-cream-50 text-muted-foreground hover:border-leaf-500'
                }`}
              >
                <Store className="h-5 w-5 text-harvest-500" />
                Verified Seller / FPO
              </button>
            </div>
          </fieldset>

          <div className="space-y-1.5">
            <Label htmlFor="login-name">Full Name</Label>
            <Input
              id="login-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="min-h-12"
            />
          </div>

          {role === 'seller' && (
            <div className="space-y-1.5">
              <Label htmlFor="login-store">Store / FPO Name</Label>
              <Input
                id="login-store"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="e.g. Cauvery Green Organics FPO"
                className="min-h-12"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="login-phone">Mobile Number</Label>
              <Input
                id="login-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="min-h-12"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="login-location">District / Village</Label>
              <Input
                id="login-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="min-h-12"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <div className="rounded-lg bg-cream-100 p-3 text-xs text-muted-foreground flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-forest-700 shrink-0 mt-0.5" />
            <span>
              Switching roles lets you test both the Farmer Dashboard and Seller Inventory Dashboard seamlessly.
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            {user ? (
              <Button
                type="button"
                variant="outline"
                className="min-h-12"
                onClick={() => {
                  logout();
                  onOpenChange(false);
                }}
              >
                Sign Out
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" className="min-h-12 px-6 bg-forest-800 hover:bg-forest-900 text-white">
              Continue as {role === 'seller' ? 'Seller' : 'Farmer'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
