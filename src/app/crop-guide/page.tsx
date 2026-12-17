'use client';

import React, { Suspense, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAgri } from '@/context/AgriContext';
import { CROP_GUIDES } from '@/data/crops';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Sprout,
  Droplets,
  CalendarClock,
  Bell,
  CheckCircle2,
  Leaf,
  ShoppingBag,
} from 'lucide-react';

function CropGuideContent() {
  const searchParams = useSearchParams();
  const cropParam = searchParams.get('crop');
  const {
    language,
    t,
    activeCropId,
    setActiveCropId,
    completedTaskIds,
    toggleCropTask,
  } = useAgri();

  useEffect(() => {
    if (cropParam && CROP_GUIDES.some((c) => c.id === cropParam)) {
      setActiveCropId(cropParam);
    }
  }, [cropParam, setActiveCropId]);

  const currentCrop = useMemo(
    () => CROP_GUIDES.find((c) => c.id === activeCropId) ?? CROP_GUIDES[0],
    [activeCropId]
  );

  const allTaskIds = currentCrop.stages.flatMap((s) => s.tasks.map((task) => task.id));
  const doneCount = allTaskIds.filter((id) => completedTaskIds.includes(id)).length;
  const progressPercent =
    allTaskIds.length > 0 ? Math.round((doneCount / allTaskIds.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
          <Sprout className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
          Seed-to-Harvest Guided Journey
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-950">
          {t.cropGuide.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">{t.cropGuide.subtitle}</p>
      </div>

      {/* Crop Selector */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wide text-forest-900">
          {t.cropGuide.selectCrop}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CROP_GUIDES.map((crop) => {
            const active = crop.id === currentCrop.id;
            return (
              <button
                key={crop.id}
                type="button"
                onClick={() => setActiveCropId(crop.id)}
                className={`text-left rounded-2xl border-2 p-3 transition flex items-center gap-3 ${
                  active
                    ? 'border-forest-800 bg-leaf-100/70 shadow-xs'
                    : 'border-border bg-white hover:border-leaf-500'
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream-100">
                  <Image src={crop.image} alt={crop.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-forest-950 truncate">
                    {language === 'ta' ? crop.nameTa : crop.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {crop.season} · {crop.durationDays}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crop Overview & Progress Banner */}
      <Card className="rounded-3xl border-border bg-white overflow-hidden shadow-xs">
        <CardContent className="p-6 grid gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cream-100">
            <Image
              src={currentCrop.image}
              alt={currentCrop.name}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge className="bg-forest-800 text-white border-0 mb-1.5">
                  {currentCrop.season} Season
                </Badge>
                <h2 className="text-2xl font-extrabold text-forest-950">
                  {language === 'ta' ? currentCrop.nameTa : currentCrop.name}
                </h2>
              </div>
              <Badge className="bg-leaf-100 text-forest-900 border-0 px-3 py-1.5 text-xs font-bold">
                <CheckCircle2 className="mr-1.5 h-4 w-4 text-leaf-600" />
                {t.cropGuide.saveToDashboard}
              </Badge>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl bg-cream-50 p-3">
                <span className="text-muted-foreground block">Duration & Yield</span>
                <strong className="text-forest-950">
                  {currentCrop.durationDays} · {currentCrop.expectedYield}
                </strong>
              </div>
              <div className="rounded-xl bg-cream-50 p-3">
                <span className="text-muted-foreground block">Suitable Soil</span>
                <strong className="text-forest-950">{currentCrop.soilType}</strong>
              </div>
              <div className="rounded-xl bg-cream-50 p-3">
                <span className="text-muted-foreground block flex items-center gap-1">
                  <Droplets className="h-3.5 w-3.5 text-leaf-600" /> Water Care
                </span>
                <strong className="text-forest-950">{currentCrop.waterRequirement}</strong>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-forest-900">
                <span>{t.cropGuide.progressLabel}</span>
                <span>
                  {doneCount} / {allTaskIds.length} tasks completed ({progressPercent}%)
                </span>
              </div>
              <Progress value={progressPercent} className="h-3 bg-cream-200" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visual Crop Growth Timeline + Stage Checklists */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-forest-950 flex items-center gap-2">
            <CalendarClock className="h-6 w-6 text-leaf-600" />
            {t.cropGuide.timelineTitle}
          </h2>
          <Link
            href="/marketplace"
            className={buttonVariants({
              variant: 'outline',
              className: 'min-h-11 rounded-xl text-xs font-bold',
            })}
          >
            <ShoppingBag className="mr-1.5 h-4 w-4 text-leaf-600" />
            Buy Recommended Inputs
          </Link>
        </div>

        <div className="relative space-y-5 pl-4 sm:pl-6 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-leaf-600/30">
          {currentCrop.stages.map((stage) => {
            const stageDone = stage.tasks.every((task) => completedTaskIds.includes(task.id));
            return (
              <Card
                key={stage.id}
                className={`relative rounded-2xl border bg-white transition ${
                  stageDone ? 'border-leaf-600 bg-leaf-100/20' : 'border-border'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[26px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-xs font-bold shadow-xs ${
                    stageDone ? 'bg-leaf-600 text-white' : 'bg-forest-900 text-white'
                  }`}
                >
                  {stage.stageNumber}
                </span>

                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <Badge variant="secondary" className="text-[11px] mb-1">
                        {stage.dayRange}
                      </Badge>
                      <h3 className="text-lg font-extrabold text-forest-950">
                        {language === 'ta' ? stage.nameTa : stage.name}
                      </h3>
                    </div>
                    {stageDone && (
                      <Badge className="bg-leaf-600 text-white border-0 self-start">
                        Stage Complete
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground">{stage.summary}</p>

                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 flex items-start gap-2">
                    <Bell className="h-4 w-4 text-harvest-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>{t.cropGuide.reminderPrefix}:</strong> {stage.reminderText}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-forest-900">
                      {t.cropGuide.stageChecklist}
                    </h4>
                    {stage.tasks.map((task) => {
                      const checked = completedTaskIds.includes(task.id);
                      return (
                        <label
                          key={task.id}
                          htmlFor={task.id}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition ${
                            checked
                              ? 'border-leaf-600/50 bg-leaf-100/50'
                              : 'border-border bg-cream-50 hover:bg-cream-100'
                          }`}
                        >
                          <Checkbox
                            id={task.id}
                            checked={checked}
                            onCheckedChange={() => toggleCropTask(task.id)}
                            className="mt-0.5"
                          />
                          <div className="space-y-1 text-sm">
                            <span
                              className={`block font-bold ${
                                checked ? 'line-through text-muted-foreground' : 'text-forest-950'
                              }`}
                            >
                              {task.title}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {task.instruction}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-forest-800 border border-leaf-600/20">
                              <Leaf className="h-3 w-3 text-leaf-600" />
                              {task.naturalInputTip}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function CropGuidePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground">Loading crop cultivation guide...</div>}>
      <CropGuideContent />
    </Suspense>
  );
}
