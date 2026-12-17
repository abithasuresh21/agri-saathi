'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { CROP_GUIDES } from '@/data/crops';
import { LOCAL_RESOURCES } from '@/data/resources';
import { FEATURED_SELLERS, FARMING_TIPS } from '@/data/products';
import { NATURAL_ALTERNATIVES } from '@/data/alternatives';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Search,
  Stethoscope,
  Leaf,
  Bug,
  Sprout,
  Wrench,
  MapPin,
  CalendarCheck2,
  ArrowRight,
  CheckCircle2,
  Star,
  Phone,
  BookOpen,
  ShieldCheck,
  Bookmark,
  Sparkles,
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { language, t, products, savedResourceIds, toggleSavedResource, setActiveCropId } = useAgri();
  const [searchQuery, setSearchQuery] = useState('');

  const quickSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; sub: string; href: string; type: string }[] = [];

    products.forEach((p) => {
      if (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.suitableCrops.some((c) => c.toLowerCase().includes(q))
      ) {
        results.push({
          label: language === 'ta' ? p.nameTa : p.name,
          sub: `₹${p.priceInr} · ${p.sellerName}`,
          href: `/marketplace/${p.id}`,
          type: 'Product',
        });
      }
    });

    NATURAL_ALTERNATIVES.forEach((a) => {
      if (
        a.conventionalProduct.toLowerCase().includes(q) ||
        a.naturalAlternative.toLowerCase().includes(q)
      ) {
        results.push({
          label: a.naturalAlternative,
          sub: `Alternative to ${a.conventionalProduct}`,
          href: `/alternatives?q=${encodeURIComponent(q)}`,
          type: 'Natural Alternative',
        });
      }
    });

    CROP_GUIDES.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.nameTa.includes(q)) {
        results.push({
          label: `${c.name} Cultivation Guide`,
          sub: `${c.season} · ${c.durationDays}`,
          href: `/crop-guide?crop=${c.id}`,
          type: 'Crop Guide',
        });
      }
    });

    LOCAL_RESOURCES.forEach((r) => {
      if (
        r.name.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        r.availableItems.some((i) => i.toLowerCase().includes(q))
      ) {
        results.push({
          label: r.name,
          sub: `${r.district} · ${r.distanceKm} km`,
          href: `/resources?q=${encodeURIComponent(q)}`,
          type: 'Local Resource',
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, products, language]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    if (quickSearchMatches.length > 0) {
      router.push(quickSearchMatches[0].href);
      return;
    }
    router.push(`/marketplace?q=${encodeURIComponent(q)}`);
  };

  const categories = [
    {
      key: 'cropDiagnosis',
      href: '/diagnose',
      icon: Stethoscope,
      tone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      data: t.categories.cropDiagnosis,
    },
    {
      key: 'naturalFertilizers',
      href: '/marketplace?category=natural-fertilizers',
      icon: Leaf,
      tone: 'bg-lime-50 text-forest-800 border-lime-200',
      data: t.categories.naturalFertilizers,
    },
    {
      key: 'pestManagement',
      href: '/alternatives?type=pesticide',
      icon: Bug,
      tone: 'bg-amber-50 text-amber-800 border-amber-200',
      data: t.categories.pestManagement,
    },
    {
      key: 'seeds',
      href: '/marketplace?category=seeds',
      icon: Sprout,
      tone: 'bg-green-50 text-green-800 border-green-200',
      data: t.categories.seeds,
    },
    {
      key: 'equipment',
      href: '/marketplace?category=equipment',
      icon: Wrench,
      tone: 'bg-stone-100 text-stone-800 border-stone-200',
      data: t.categories.equipment,
    },
    {
      key: 'localResources',
      href: '/resources',
      icon: MapPin,
      tone: 'bg-teal-50 text-teal-800 border-teal-200',
      data: t.categories.localResources,
    },
    {
      key: 'cropGuidance',
      href: '/crop-guide',
      icon: CalendarCheck2,
      tone: 'bg-orange-50 text-orange-800 border-orange-200',
      data: t.categories.cropGuidance,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-farm.jpg"
            alt="Sunlit emerald green Indian paddy fields in morning light"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-900/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge className="inline-flex items-center gap-1.5 rounded-full bg-leaf-600/30 border border-leaf-500/40 px-3.5 py-1.5 text-xs font-semibold text-leaf-100">
              <Sparkles className="h-3.5 w-3.5" />
              {t.hero.badge}
            </Badge>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              {t.hero.heading}
            </h1>

            <p className="text-base sm:text-lg text-cream-100/90 max-w-2xl leading-relaxed">
              {t.hero.subheading}
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <search>
                <form
                  onSubmit={handleHeroSearch}
                  className="flex flex-col sm:flex-row gap-2 rounded-2xl bg-white p-2 shadow-xl"
                >
                  <div className="relative flex-1 flex items-center">
                    <Search className="absolute left-3.5 h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    <label htmlFor="hero-search-input" className="sr-only">
                      {t.hero.searchPlaceholder}
                    </label>
                    <Input
                      id="hero-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.hero.searchPlaceholder}
                      className="min-h-12 border-0 pl-11 pr-3 text-forest-950 placeholder:text-muted-foreground focus-visible:ring-0 shadow-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 px-6 text-sm font-bold text-white shrink-0"
                  >
                    {t.hero.searchButton}
                  </Button>
                </form>
              </search>

              {quickSearchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-border bg-white p-2 shadow-2xl text-forest-950">
                  {quickSearchMatches.map((item, idx) => (
                    <Link
                      key={`${item.href}-${idx}`}
                      href={item.href}
                      className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-cream-100 transition"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{item.label}</p>
                        <p className="text-xs text-muted-foreground truncate">{item.sub}</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-[11px]">
                        {item.type}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/diagnose"
                className={buttonVariants({
                  className: 'min-h-12 rounded-xl bg-leaf-600 hover:bg-leaf-500 text-white font-bold px-5',
                })}
              >
                <Stethoscope className="mr-2 h-4 w-4" />
                {t.hero.quickDiagnose}
              </Link>
              <Link
                href="/alternatives"
                className={buttonVariants({
                  variant: 'outline',
                  className:
                    'min-h-12 rounded-xl border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold px-5',
                })}
              >
                <Leaf className="mr-2 h-4 w-4" />
                {t.hero.quickAlternatives}
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-leaf-100/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-leaf-500" />
                {t.hero.trustNote1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-leaf-500" />
                {t.hero.trustNote2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sprout className="h-4 w-4 text-leaf-500" />
                {t.hero.trustNote3}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Category Cards */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-forest-950">
              {t.categories.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              {t.categories.sectionSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link key={cat.key} href={cat.href} className="group">
                <Card className="agri-card-hover h-full rounded-2xl border-border bg-white shadow-xs">
                  <CardContent className="flex flex-col items-start gap-3 p-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cat.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-forest-950 group-hover:text-leaf-600 transition-colors">
                        {cat.data.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-snug">{cat.data.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Seasonal Crop Recommendations */}
      <section className="bg-cream-100/80 border-y border-border/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-forest-950">
                {t.home.seasonalTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                {t.home.seasonalSubtitle}
              </p>
            </div>
            <Link
              href="/crop-guide"
              className="inline-flex items-center gap-1 text-sm font-bold text-forest-800 hover:text-leaf-600 shrink-0"
            >
              {t.home.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CROP_GUIDES.map((crop) => (
              <Card
                key={crop.id}
                className="agri-card-hover overflow-hidden rounded-2xl border-border bg-white"
              >
                <div className="relative aspect-[16/10] w-full bg-cream-50">
                  <Image
                    src={crop.image}
                    alt={crop.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <Badge className="absolute top-3 right-3 bg-forest-900/90 text-white text-xs">
                    {crop.season}
                  </Badge>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-forest-950">
                      {language === 'ta' ? crop.nameTa : crop.name}
                    </h3>
                    <p className="text-xs font-medium text-muted-foreground">
                      {crop.durationDays} · {crop.stages.length} guided stages
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{crop.soilType}</p>
                  <Link
                    href={`/crop-guide?crop=${crop.id}`}
                    onClick={() => setActiveCropId(crop.id)}
                    className={buttonVariants({
                      variant: 'secondary',
                      className: 'w-full min-h-11 rounded-xl bg-secondary text-forest-900 hover:bg-leaf-100 font-bold',
                    })}
                  >
                    {t.home.startJourney}
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-forest-950">
              {t.home.popularProductsTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              {t.home.popularProductsSubtitle}
            </p>
          </div>
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-1 text-sm font-bold text-forest-800 hover:text-leaf-600 shrink-0"
          >
            {t.home.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Nearby Resources & Featured Sellers */}
      <section className="bg-cream-100/80 border-y border-border/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12">
          {/* Nearby Resources */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-forest-950">
                  {t.home.nearbyResourcesTitle}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">{t.home.nearbyResourcesSubtitle}</p>
              </div>
              <Link
                href="/resources"
                className="inline-flex items-center gap-1 text-sm font-bold text-forest-800 hover:text-leaf-600 shrink-0"
              >
                {t.home.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {LOCAL_RESOURCES.slice(0, 3).map((res) => {
                const isSaved = savedResourceIds.includes(res.id);
                return (
                  <Card key={res.id} className="rounded-2xl border-border bg-white">
                    <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-forest-950">{res.name}</h3>
                          {res.verified && (
                            <Badge className="bg-leaf-100 text-forest-900 border-0 text-[11px]">
                              <CheckCircle2 className="mr-1 h-3 w-3 text-leaf-600" />
                              {t.resources.verified}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-leaf-600 shrink-0" />
                          {res.address}, {res.district} ·{' '}
                          <strong className="text-forest-800">
                            {res.distanceKm} {t.resources.distanceAway}
                          </strong>
                        </p>
                        <p className="text-xs text-forest-800 font-medium">
                          {res.availableItems.slice(0, 2).join(' · ')} ({res.priceRange})
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`tel:${res.phone}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-cream-50 px-3 text-xs font-bold text-forest-900 hover:bg-cream-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </a>
                        <Button
                          type="button"
                          variant={isSaved ? 'default' : 'outline'}
                          onClick={() => toggleSavedResource(res.id)}
                          className={`min-h-11 rounded-xl text-xs font-bold ${
                            isSaved ? 'bg-forest-800 text-white' : ''
                          }`}
                        >
                          <Bookmark className="mr-1.5 h-3.5 w-3.5" />
                          {isSaved ? t.resources.savedResource : t.resources.saveResource}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Featured Sellers */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-forest-950">
                {t.home.featuredSellersTitle}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">{t.home.featuredSellersSubtitle}</p>
            </div>

            <div className="space-y-3">
              {FEATURED_SELLERS.map((seller) => (
                <Card key={seller.id} className="rounded-2xl border-border bg-white">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-forest-950 flex items-center gap-1.5">
                          {seller.name}
                          {seller.verified && (
                            <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0" />
                          )}
                        </h3>
                        <p className="text-xs text-muted-foreground">{seller.location}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-leaf-100 px-2 py-1 text-xs font-bold text-forest-900">
                        <Star className="h-3.5 w-3.5 fill-harvest-500 text-harvest-500" />
                        {seller.rating}
                      </span>
                    </div>
                    <p className="text-xs text-foreground/80">{seller.specialty}</p>
                    <div className="flex items-center justify-between pt-1">
                      <Badge variant="secondary" className="text-[11px]">
                        {seller.badgeText}
                      </Badge>
                      <Link
                        href="/marketplace"
                        className="text-xs font-bold text-forest-800 hover:underline"
                      >
                        {seller.productCount} products →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Farming Tips */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-forest-950">
              {t.home.farmingTipsTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              {t.home.farmingTipsSubtitle}
            </p>
          </div>
          <Link
            href="/assistant"
            className="inline-flex items-center gap-1 text-sm font-bold text-forest-800 hover:text-leaf-600 shrink-0"
          >
            Ask AI Assistant
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FARMING_TIPS.map((tip) => (
            <Card key={tip.id} className="rounded-2xl border-border bg-white">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <Badge className="bg-leaf-100 text-forest-900 border-0">{tip.category}</Badge>
                  <span className="text-muted-foreground inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5" />
                    {tip.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-forest-950 leading-snug">
                  {language === 'ta' ? tip.titleTa : tip.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.summary}</p>
                <div className="rounded-xl bg-cream-100 p-3 text-xs text-forest-900 leading-relaxed">
                  <strong className="block text-forest-950 mb-0.5">Field Action:</strong>
                  {tip.actionableStep}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
