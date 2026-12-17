'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { LOCAL_RESOURCES } from '@/data/resources';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  MapPin,
  Search,
  Phone,
  CheckCircle2,
  Clock,
  Bookmark,
  Navigation,
  AlertCircle,
} from 'lucide-react';
import type { ResourceCategory } from '@/types/agri';

const CATEGORY_LABELS: Record<ResourceCategory, string> = {
  'compost-maker': 'Compost Makers',
  'cow-dung-supplier': 'Cow Dung Suppliers',
  nursery: 'Plant Nurseries',
  'seed-seller': 'Seed Sellers',
  'equipment-provider': 'Equipment & Rentals',
  'organic-input-producer': 'Organic Input Producers',
};

function ResourcesContent() {
  const { t, savedResourceIds, toggleSavedResource } = useAgri();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<string>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(LOCAL_RESOURCES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOCAL_RESOURCES.filter((res) => {
      const matchesCat = category === 'all' || res.category === category;
      const matchesVerified = !verifiedOnly || res.verified;
      const matchesQ =
        !q ||
        res.name.toLowerCase().includes(q) ||
        res.district.toLowerCase().includes(q) ||
        res.address.toLowerCase().includes(q) ||
        res.pincode.includes(q) ||
        res.availableItems.some((i) => i.toLowerCase().includes(q));
      return matchesCat && matchesVerified && matchesQ;
    });
  }, [query, category, verifiedOnly]);

  const selectedResource =
    filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="space-y-2 max-w-3xl">
        <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
          <MapPin className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
          Regional Village & District Directory
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-950">
          {t.resources.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">{t.resources.subtitle}</p>
      </div>

      {/* Filters */}
      <Card className="rounded-2xl border-border bg-white">
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <label htmlFor="res-search" className="sr-only">
                {t.resources.searchPlaceholder}
              </label>
              <Input
                id="res-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.resources.searchPlaceholder}
                className="min-h-12 pl-10 rounded-xl"
              />
            </div>

            <label
              htmlFor="verified-only"
              className="flex items-center gap-2.5 rounded-xl border border-border bg-cream-50 px-4 min-h-12 cursor-pointer text-sm font-semibold text-forest-900"
            >
              <Checkbox
                id="verified-only"
                checked={verifiedOnly}
                onCheckedChange={(v) => setVerifiedOnly(Boolean(v))}
              />
              Verified Suppliers Only
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={category === 'all' ? 'default' : 'outline'}
              onClick={() => setCategory('all')}
              className={`min-h-10 rounded-xl text-xs font-semibold ${
                category === 'all' ? 'bg-forest-800 text-white' : ''
              }`}
            >
              All Types ({LOCAL_RESOURCES.length})
            </Button>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <Button
                key={key}
                type="button"
                variant={category === key ? 'default' : 'outline'}
                onClick={() => setCategory(key)}
                className={`min-h-10 rounded-xl text-xs font-semibold ${
                  category === key ? 'bg-forest-800 text-white' : ''
                }`}
              >
                {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interactive Map + Listing Grid */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Interactive Map View */}
        <Card className="lg:col-span-5 rounded-2xl border-border bg-white overflow-hidden lg:sticky lg:top-20">
          <CardHeader className="pb-3 border-b border-border/70">
            <CardTitle className="text-base font-bold text-forest-950 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-leaf-600" />
                {t.resources.mapTitle}
              </span>
              <span className="text-xs font-medium text-muted-foreground">Sample District Grid</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-2xl border border-leaf-600/30 bg-[#EBF5EC] overflow-hidden">
              {/* Decorative agricultural map roads & river lines */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full pointer-events-none"
                aria-hidden="true"
              >
                <path d="M0 30 Q 45 25, 100 42" stroke="#B7DFC2" strokeWidth="2.5" fill="none" />
                <path d="M20 0 L 58 100" stroke="#D5E8D9" strokeWidth="1.5" fill="none" />
                <path d="M0 72 L 100 58" stroke="#D5E8D9" strokeWidth="1.5" fill="none" />
                <circle cx="50" cy="54" r="24" stroke="#8AC79B" strokeDasharray="2 2" fill="none" />
                <circle cx="50" cy="54" r="40" stroke="#A6D4B2" strokeDasharray="2 2" fill="none" />
              </svg>

              {/* Center farmer pin */}
              <div
                style={{ left: '50%', top: '54%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              >
                <span className="h-4 w-4 rounded-full bg-harvest-500 ring-4 ring-white shadow-md" />
                <span className="mt-1 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-forest-950 shadow-xs">
                  Your Area
                </span>
              </div>

              {/* Resource Pins */}
              {filtered.map((res) => {
                const isSelected = selectedResource?.id === res.id;
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => setSelectedId(res.id)}
                    style={{ left: `${res.mapCoords.x}%`, top: `${res.mapCoords.y}%` }}
                    aria-label={`Select ${res.name} (${res.distanceKm} km away)`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center transition-transform ${
                      isSelected ? 'scale-110 z-30' : 'hover:scale-105'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-md ${
                        isSelected
                          ? 'bg-forest-950 text-white'
                          : res.verified
                            ? 'bg-leaf-600 text-white'
                            : 'bg-amber-600 text-white'
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span
                      className={`mt-1 max-w-28 truncate rounded px-1.5 py-0.5 text-[10px] font-bold shadow-xs ${
                        isSelected ? 'bg-forest-950 text-white' : 'bg-white/95 text-forest-950'
                      }`}
                    >
                      {res.distanceKm} km
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedResource ? (
              <div className="rounded-xl bg-cream-100 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge className="bg-white text-forest-900 text-[11px] mb-1">
                      {CATEGORY_LABELS[selectedResource.category]}
                    </Badge>
                    <h3 className="text-base font-bold text-forest-950">{selectedResource.name}</h3>
                  </div>
                  <span className="text-xs font-extrabold text-forest-800 shrink-0">
                    {selectedResource.distanceKm} {t.resources.distanceAway}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {selectedResource.address}, {selectedResource.district} - {selectedResource.pincode}
                </p>
                <p className="text-xs font-semibold text-forest-900">
                  Price Guide: {selectedResource.priceRange}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`tel:${selectedResource.phone}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-forest-800 px-3 text-xs font-bold text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {selectedResource.phone}
                  </a>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        {/* Resource Cards List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-forest-950">
              {t.resources.listTitle} ({filtered.length})
            </h2>
          </div>

          {filtered.length === 0 ? (
            <Card className="rounded-2xl border-border bg-white">
              <CardContent className="py-12 text-center space-y-3">
                <p className="font-bold text-forest-950">{t.common.noResults}</p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                    setVerifiedOnly(false);
                  }}
                >
                  {t.common.resetFilters}
                </Button>
              </CardContent>
            </Card>
          ) : (
            filtered.map((res) => {
              const isSaved = savedResourceIds.includes(res.id);
              const isSelected = selectedResource?.id === res.id;
              return (
                <Card
                  key={res.id}
                  onClick={() => setSelectedId(res.id)}
                  className={`cursor-pointer rounded-2xl transition ${
                    isSelected
                      ? 'border-2 border-forest-800 bg-white shadow-md'
                      : 'border-border bg-white hover:border-leaf-500'
                  }`}
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="text-[11px]">
                            {CATEGORY_LABELS[res.category]}
                          </Badge>
                          {res.verified ? (
                            <Badge className="bg-leaf-100 text-forest-900 border-0 text-[11px]">
                              <CheckCircle2 className="mr-1 h-3 w-3 text-leaf-600" />
                              {res.verificationLabel}
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-100 text-amber-950 border-0 text-[11px]">
                              <AlertCircle className="mr-1 h-3 w-3" />
                              {res.verificationLabel}
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-extrabold text-forest-950">{res.name}</h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          className={`border-0 text-xs ${
                            res.availabilityStatus === 'available'
                              ? 'bg-emerald-100 text-emerald-900'
                              : res.availabilityStatus === 'limited'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-stone-100 text-stone-800'
                          }`}
                        >
                          {res.availabilityStatus === 'available'
                            ? 'Available Now'
                            : res.availabilityStatus === 'limited'
                              ? 'Limited Stock'
                              : 'Seasonal'}
                        </Badge>
                        <span className="text-xs font-extrabold text-forest-800">
                          {res.distanceKm} {t.resources.distanceAway}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-leaf-600 shrink-0" />
                      {res.address}, {res.district}, {res.state} – {res.pincode}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {res.availableItems.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg bg-cream-100 px-2.5 py-1 text-xs font-medium text-forest-900"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border/70">
                      <div className="space-y-0.5 text-xs">
                        <p className="font-bold text-forest-950">{res.priceRange}</p>
                        <p className="text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {res.hours}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${res.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-cream-50 px-3.5 text-xs font-bold text-forest-900 hover:bg-cream-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {res.phone}
                        </a>
                        <Button
                          type="button"
                          variant={isSaved ? 'default' : 'outline'}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSavedResource(res.id);
                          }}
                          className={`min-h-11 rounded-xl text-xs font-bold ${
                            isSaved ? 'bg-forest-800 text-white' : ''
                          }`}
                        >
                          <Bookmark className="mr-1.5 h-3.5 w-3.5" />
                          {isSaved ? t.resources.savedResource : t.resources.saveResource}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">Loading local resources...</div>}>
      <ResourcesContent />
    </Suspense>
  );
}
