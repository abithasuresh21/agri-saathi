'use client';

import React from 'react';
import Link from 'next/link';
import { useAgri } from '@/context/AgriContext';
import { FUTURE_INDIAN_LANGUAGES } from '@/i18n';
import { Sprout, ShieldAlert, Languages } from 'lucide-react';

export function Footer() {
  const { t } = useAgri();

  return (
    <footer className="mt-auto border-t border-border bg-forest-950 text-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-leaf-600 text-white">
                <Sprout className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">{t.brand.name}</span>
            </div>
            <p className="text-sm text-cream-100/80 leading-relaxed">{t.brand.tagline}</p>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-forest-900 px-3 py-1.5 text-xs text-leaf-100">
              <Languages className="h-3.5 w-3.5" />
              <span>
                Active: English, தமிழ் · Ready for:{' '}
                {FUTURE_INDIAN_LANGUAGES.map((l) => l.nativeName).join(', ')}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-leaf-100 mb-3">
              Farming Guidance
            </h3>
            <ul className="space-y-2 text-sm text-cream-100/80">
              <li>
                <Link href="/diagnose" className="hover:text-white transition">
                  {t.nav.cropDiagnosis}
                </Link>
              </li>
              <li>
                <Link href="/alternatives" className="hover:text-white transition">
                  {t.nav.naturalAlternatives}
                </Link>
              </li>
              <li>
                <Link href="/crop-guide" className="hover:text-white transition">
                  {t.nav.cropGuide}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-white transition">
                  {t.nav.aiAssistant}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-leaf-100 mb-3">
              Market & Local Hubs
            </h3>
            <ul className="space-y-2 text-sm text-cream-100/80">
              <li>
                <Link href="/marketplace" className="hover:text-white transition">
                  {t.nav.marketplace}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition">
                  {t.nav.findResources}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/farmer" className="hover:text-white transition">
                  {t.nav.farmerDashboard}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/seller" className="hover:text-white transition">
                  {t.nav.sellerDashboard}
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-forest-800 bg-forest-900/70 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase">
              <ShieldAlert className="h-4 w-4" />
              Transparency & Preview Status
            </div>
            <p className="text-xs text-cream-100/80 leading-relaxed">{t.common.footerNote}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-forest-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-100/70">
          <p>© 2026 AGRI SAATHI. Built for accessible, science-informed farming.</p>
          <p>Verify severe crop diseases with your local Krishi Vigyan Kendra (KVK).</p>
        </div>
      </div>
    </footer>
  );
}
