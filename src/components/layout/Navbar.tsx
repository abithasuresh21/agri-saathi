'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { SUPPORTED_LANGUAGES } from '@/i18n';
import { LoginModal } from './LoginModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Sprout,
  ShoppingCart,
  Menu,
  Globe,
  UserCircle2,
  Stethoscope,
  LayoutDashboard,
  Store,
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t, user, cartCount } = useAgri();
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = [
    { href: '/', label: t.nav.home },
    { href: '/alternatives', label: t.nav.naturalAlternatives },
    { href: '/marketplace', label: t.nav.marketplace },
    { href: '/crop-guide', label: t.nav.cropGuide },
    { href: '/resources', label: t.nav.findResources },
    { href: '/assistant', label: t.nav.aiAssistant },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-forest-700"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-white shadow-sm">
              <Sprout className="h-5 w-5 text-leaf-100" />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-forest-900">
                {t.brand.name}
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-muted-foreground">
                Natural Farm Companion
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? 'bg-leaf-100 text-forest-900'
                    : 'text-foreground/80 hover:bg-cream-100 hover:text-forest-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Diagnosis Pill on lg+ */}
            <Link
              href="/diagnose"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-leaf-600/30 bg-leaf-100/70 px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-leaf-100 transition"
            >
              <Stethoscope className="h-3.5 w-3.5 text-leaf-600" />
              {t.nav.cropDiagnosis}
            </Link>

            {/* Language Selector */}
            <div className="flex items-center rounded-lg border border-border bg-cream-50 p-0.5">
              <Globe className="ml-1.5 h-3.5 w-3.5 text-forest-700 hidden sm:block" aria-hidden="true" />
              <label htmlFor="lang-select" className="sr-only">
                {t.common.languageLabel}
              </label>
              <select
                id="lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'ta')}
                className="bg-transparent px-2 py-1.5 text-xs sm:text-sm font-semibold text-forest-900 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>

            {/* Cart Button */}
            <Link
              href="/cart"
              aria-label={`${t.nav.cart} (${cartCount})`}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 sm:px-3 text-sm font-semibold text-forest-900 hover:bg-cream-50 transition"
            >
              <ShoppingCart className="h-4 w-4 text-forest-800" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              {cartCount > 0 && (
                <Badge className="h-5 min-w-5 px-1.5 bg-harvest-500 text-white text-[11px] font-bold">
                  {cartCount}
                </Badge>
              )}
            </Link>

            {/* Dashboard Link */}
            {user && (
              <Link
                href={user.role === 'seller' ? '/dashboard/seller' : '/dashboard/farmer'}
                className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg bg-cream-100 px-3 text-sm font-semibold text-forest-900 hover:bg-cream-200 transition"
              >
                {user.role === 'seller' ? (
                  <Store className="h-4 w-4 text-harvest-500" />
                ) : (
                  <LayoutDashboard className="h-4 w-4 text-leaf-600" />
                )}
                <span className="hidden lg:inline">
                  {user.role === 'seller' ? t.nav.sellerDashboard : t.nav.farmerDashboard}
                </span>
              </Link>
            )}

            {/* Login / User Account */}
            <Button
              type="button"
              onClick={() => setLoginOpen(true)}
              variant={user ? 'outline' : 'default'}
              className={`h-10 gap-1.5 rounded-lg text-sm font-semibold ${
                user
                  ? 'border-forest-700/30 text-forest-900 hover:bg-leaf-100/50'
                  : 'bg-forest-800 hover:bg-forest-900 text-white'
              }`}
            >
              <UserCircle2 className="h-4 w-4" />
              <span className="hidden md:inline max-w-28 truncate">
                {user ? user.name.split(' ')[0] : t.nav.login}
              </span>
            </Button>

            {/* Mobile Hamburger Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="xl:hidden h-10 w-10 border-border"
                  />
                }
              >
                <Menu className="h-5 w-5 text-forest-900" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-cream-50 p-0">
                <SheetHeader className="border-b border-border bg-white p-4 text-left">
                  <SheetTitle className="flex items-center gap-2 text-forest-900 font-bold">
                    <Sprout className="h-5 w-5 text-leaf-600" />
                    {t.brand.name}
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
                  {[
                    ...primaryLinks,
                    { href: '/diagnose', label: t.nav.cropDiagnosis },
                    { href: '/dashboard/farmer', label: t.nav.farmerDashboard },
                    { href: '/dashboard/seller', label: t.nav.sellerDashboard },
                    { href: '/orders', label: t.marketplace.orderTrackingTitle },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`touch-target flex items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                        isActive(item.href)
                          ? 'bg-forest-800 text-white'
                          : 'text-forest-900 hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
}
