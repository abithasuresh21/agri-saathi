'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { NATURAL_ALTERNATIVES } from '@/data/alternatives';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Search,
  Leaf,
  AlertTriangle,
  ShieldAlert,
  FlaskConical,
  Sprout,
  Clock,
  IndianRupee,
  ArrowRight,
} from 'lucide-react';

function AlternativesContent() {
  const { language, t } = useAgri();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialType = searchParams.get('type') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [typeFilter, setTypeFilter] = useState<string>(initialType);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NATURAL_ALTERNATIVES.filter((item) => {
      const matchesType = typeFilter === 'all' || item.conventionalType === typeFilter;
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !q ||
        item.conventionalProduct.toLowerCase().includes(q) ||
        item.naturalAlternative.toLowerCase().includes(q) ||
        item.conventionalPurpose.toLowerCase().includes(q) ||
        item.appropriateCrops.some((c) => c.toLowerCase().includes(q)) ||
        item.ingredients.some((i) => i.toLowerCase().includes(q));
      return matchesType && matchesCat && matchesQuery;
    });
  }, [query, typeFilter, categoryFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="space-y-2 max-w-3xl">
        <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
          <Leaf className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
          Science-Supported Organic & Biological Database
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-950">
          {t.alternatives.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">{t.alternatives.subtitle}</p>
      </div>

      {/* Scientific Honesty Banner */}
      <Alert className="border-amber-300 bg-harvest-100 text-forest-950 rounded-2xl">
        <ShieldAlert className="h-5 w-5 text-harvest-500" />
        <AlertTitle className="font-bold">Scientific Limitations & Honesty Notice</AlertTitle>
        <AlertDescription className="text-sm text-forest-900/90 mt-1">
          {t.alternatives.scientificDisclaimer}
        </AlertDescription>
      </Alert>

      {/* Search & Filters */}
      <Card className="rounded-2xl border-border bg-white">
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <label htmlFor="alt-search" className="sr-only">
                {t.alternatives.searchPlaceholder}
              </label>
              <Input
                id="alt-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.alternatives.searchPlaceholder}
                className="min-h-12 pl-10 rounded-xl"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: t.alternatives.allTypes },
                { value: 'fertilizer', label: 'Fertilizers' },
                { value: 'pesticide', label: 'Pesticides' },
                { value: 'fungicide', label: 'Fungicides' },
                { value: 'soil-amendment', label: 'Soil Amendments' },
              ].map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  variant={typeFilter === opt.value ? 'default' : 'outline'}
                  onClick={() => setTypeFilter(opt.value)}
                  className={`min-h-11 rounded-xl text-xs sm:text-sm font-semibold ${
                    typeFilter === opt.value ? 'bg-forest-800 text-white' : ''
                  }`}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-muted-foreground mr-1">Natural Input Type:</span>
            {[
              { value: 'all', label: 'All' },
              { value: 'vermicompost', label: 'Vermicompost' },
              { value: 'compost', label: 'Enriched Compost' },
              { value: 'neem-cake', label: 'Neem Cake' },
              { value: 'green-manure', label: 'Green Manure & FYM' },
              { value: 'biopesticide', label: 'Bio-Control / NSKE' },
            ].map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategoryFilter(cat.value)}
                className={`rounded-full px-3 py-1.5 font-semibold border transition ${
                  categoryFilter === cat.value
                    ? 'bg-leaf-100 border-forest-700 text-forest-950'
                    : 'bg-cream-50 border-border text-muted-foreground hover:bg-cream-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {filtered.length === 0 ? (
        <Card className="rounded-2xl border-border bg-white">
          <CardContent className="py-12 text-center space-y-3">
            <p className="text-base font-bold text-forest-950">{t.common.noResults}</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery('');
                setTypeFilter('all');
                setCategoryFilter('all');
              }}
            >
              {t.common.resetFilters}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {filtered.map((item) => (
            <Card key={item.id} className="rounded-2xl border-border bg-white shadow-xs overflow-hidden">
              <div className="border-b border-border bg-cream-100/70 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="bg-white text-xs capitalize">
                      Conventional {item.conventionalType}
                    </Badge>
                    <span className="text-sm font-bold text-red-900">{item.conventionalProduct}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <strong>{t.alternatives.conventionalPurpose}:</strong> {item.conventionalPurpose}
                  </p>
                </div>

                <div className="rounded-xl bg-forest-800 px-4 py-2.5 text-white md:text-right">
                  <span className="block text-[11px] uppercase tracking-wider text-leaf-100">
                    {t.alternatives.naturalAlternative}
                  </span>
                  <strong className="text-sm sm:text-base font-extrabold">
                    {language === 'ta' ? item.naturalAlternativeTa : item.naturalAlternative}
                  </strong>
                </div>
              </div>

              <CardContent className="p-5 space-y-5">
                <div className="grid gap-4 md:grid-cols-3 text-sm">
                  <div className="rounded-xl bg-cream-50 p-3.5 space-y-1.5">
                    <h3 className="font-bold text-forest-950 flex items-center gap-1.5 text-xs uppercase">
                      <FlaskConical className="h-4 w-4 text-leaf-600" />
                      {t.alternatives.ingredients}
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-foreground/85">
                      {item.ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-muted-foreground pt-1">
                      <strong>{t.alternatives.localAvailability}:</strong> {item.localAvailability}
                    </p>
                  </div>

                  <div className="rounded-xl bg-cream-50 p-3.5 space-y-1.5">
                    <h3 className="font-bold text-forest-950 flex items-center gap-1.5 text-xs uppercase">
                      <Sprout className="h-4 w-4 text-leaf-600" />
                      {t.alternatives.preparation}
                    </h3>
                    <ol className="list-decimal pl-4 space-y-1 text-xs text-foreground/85">
                      {item.preparationProcess.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl bg-leaf-100/50 p-3.5 space-y-2">
                    <h3 className="font-bold text-forest-950 text-xs uppercase">
                      {t.alternatives.application} & {t.alternatives.dosage}
                    </h3>
                    <p className="text-xs text-forest-950">{item.applicationMethod}</p>
                    <div className="rounded-lg bg-white p-2.5 text-xs border border-leaf-600/20">
                      <strong className="text-forest-900 block">Dosage:</strong>
                      {item.dosage}
                      <span className="block text-[11px] text-muted-foreground mt-1">
                        {item.dosageScientificNote}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Metadata row */}
                <div className="grid gap-3 sm:grid-cols-3 text-xs border-y border-border/70 py-3">
                  <div className="flex items-start gap-2">
                    <Sprout className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-forest-950 block">
                        {t.alternatives.appropriateCrops}
                      </span>
                      <span className="text-muted-foreground">{item.appropriateCrops.join(', ')}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-forest-950 block">{t.alternatives.frequency}</span>
                      <span className="text-muted-foreground">{item.frequency}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <IndianRupee className="h-4 w-4 text-harvest-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-forest-950 block">
                        {t.alternatives.costEstimate}
                      </span>
                      <span className="text-muted-foreground">{item.costEstimateInr}</span>
                    </div>
                  </div>
                </div>

                {/* Limitations & Precautions */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 space-y-1.5">
                    <h4 className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-harvest-500" />
                      {t.alternatives.limitations}
                    </h4>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-amber-950/90">
                      {item.limitations.map((lim, i) => (
                        <li key={i}>{lim}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-cream-100 border border-border p-3.5 space-y-1.5">
                    <h4 className="text-xs font-bold text-forest-950 flex items-center gap-1.5">
                      <ShieldAlert className="h-4 w-4 text-forest-800" />
                      {t.alternatives.precautions}
                    </h4>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-forest-900">
                      {item.precautions.map((pre, i) => (
                        <li key={i}>{pre}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <Link
                    href="/resources"
                    className={buttonVariants({
                      variant: 'outline',
                      className: 'min-h-11 rounded-xl text-xs font-bold',
                    })}
                  >
                    Find Nearby Makers
                  </Link>
                  <Link
                    href="/marketplace"
                    className={buttonVariants({
                      className:
                        'min-h-11 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold',
                    })}
                  >
                    Shop Natural Inputs
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AlternativesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">Loading natural alternatives database...</div>}>
      <AlternativesContent />
    </Suspense>
  );
}
