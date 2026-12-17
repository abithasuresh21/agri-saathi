'use client';

import React from 'react';
import Link from 'next/link';
import { useAgri } from '@/context/AgriContext';
import { CROP_GUIDES } from '@/data/crops';
import { LOCAL_RESOURCES } from '@/data/resources';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Sprout,
  Bell,
  Bookmark,
  PackageCheck,
  Bot,
  ArrowRight,
  ShoppingBag,
  Phone,
  MapPin,
} from 'lucide-react';

export default function FarmerDashboardPage() {
  const {
    language,
    t,
    user,
    orders,
    savedResourceIds,
    toggleSavedResource,
    activeCropId,
    completedTaskIds,
    chatHistory,
  } = useAgri();

  const activeCrop = CROP_GUIDES.find((c) => c.id === activeCropId) ?? CROP_GUIDES[0];
  const allCropTasks = activeCrop.stages.flatMap((s) => s.tasks);
  const completedCount = allCropTasks.filter((task) => completedTaskIds.includes(task.id)).length;
  const progressPercent =
    allCropTasks.length > 0 ? Math.round((completedCount / allCropTasks.length) * 100) : 0;

  const upcomingStages = activeCrop.stages.filter((stage) =>
    stage.tasks.some((task) => !completedTaskIds.includes(task.id))
  );

  const savedResources = LOCAL_RESOURCES.filter((r) => savedResourceIds.includes(r.id));

  const purchasedProducts = orders.flatMap((o) =>
    o.items.map((item) => ({
      ...item,
      orderId: o.id,
      status: o.status,
    }))
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold mb-1.5">
            Farmer Workspace · {user?.location ?? 'Tamil Nadu'}
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-950">
            {t.dashboards.farmerTitle}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{t.dashboards.farmerSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/diagnose"
            className={buttonVariants({
              variant: 'outline',
              className: 'min-h-11 rounded-xl font-bold text-xs',
            })}
          >
            New Leaf Diagnosis
          </Link>
          <Link
            href="/dashboard/seller"
            className={buttonVariants({
              className:
                'min-h-11 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold text-xs',
            })}
          >
            Open Seller View
          </Link>
        </div>
      </div>

      {/* Top Row: Active Crop Journey & Upcoming Reminders */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 rounded-2xl border-border bg-white">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <Sprout className="h-5 w-5 text-leaf-600" />
              {t.dashboards.activeCropJourneys}
            </CardTitle>
            <Link
              href={`/crop-guide?crop=${activeCrop.id}`}
              className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1"
            >
              Open Checklist <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl bg-leaf-100/50 border border-leaf-600/20 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-forest-950">
                    {language === 'ta' ? activeCrop.nameTa : activeCrop.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {activeCrop.season} Season · {activeCrop.durationDays}
                  </p>
                </div>
                <Badge className="bg-forest-800 text-white border-0">
                  {progressPercent}% Complete
                </Badge>
              </div>
              <Progress value={progressPercent} className="h-2.5 bg-white" />
              <p className="text-xs font-medium text-forest-900">
                {completedCount} of {allCropTasks.length} stage tasks completed
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 rounded-2xl border-border bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <Bell className="h-5 w-5 text-harvest-500" />
              {t.dashboards.farmingReminders}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingStages.length === 0 ? (
              <p className="text-sm text-leaf-600 font-semibold">
                All stages for {activeCrop.name} are marked complete!
              </p>
            ) : (
              upcomingStages.slice(0, 2).map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs space-y-1"
                >
                  <p className="font-bold text-amber-950">
                    Stage {stage.stageNumber}: {stage.name} ({stage.dayRange})
                  </p>
                  <p className="text-amber-900">{stage.reminderText}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Middle Row: Purchased Products & Saved Local Resources */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border-border bg-white">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-leaf-600" />
              {t.dashboards.purchasedProducts}
            </CardTitle>
            <Link href="/orders" className="text-xs font-bold text-forest-800 hover:underline">
              {t.dashboards.orderHistory} →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {purchasedProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No requested products yet.</p>
            ) : (
              purchasedProducts.map((item, idx) => (
                <div
                  key={`${item.orderId}-${item.productId}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-cream-50 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-forest-950">{item.productName}</p>
                    <p className="text-muted-foreground">
                      Qty {item.quantity} · {item.sellerName} · {item.orderId}
                    </p>
                  </div>
                  <Badge variant="secondary" className="capitalize shrink-0">
                    {item.status.replace(/_/g, ' ')}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border bg-white">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-leaf-600" />
              {t.dashboards.savedResources}
            </CardTitle>
            <Link href="/resources" className="text-xs font-bold text-forest-800 hover:underline">
              Find More →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {savedResources.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Save local compost makers or nurseries from the Local Resource Finder.
              </p>
            ) : (
              savedResources.map((res) => (
                <div
                  key={res.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-cream-50 p-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-bold text-forest-950 truncate">{res.name}</p>
                    <p className="text-muted-foreground flex items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {res.district} · {res.distanceKm} km
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${res.phone}`}
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-white px-2.5 font-bold text-forest-900"
                    >
                      <Phone className="h-3 w-3" /> Call
                    </a>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleSavedResource(res.id)}
                      className="text-xs text-muted-foreground hover:text-destructive"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Order History & Support / AI Conversations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl border-border bg-white">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <PackageCheck className="h-5 w-5 text-leaf-600" />
              {t.dashboards.orderHistory}
            </CardTitle>
            <Link href="/orders" className="text-xs font-bold text-forest-800 hover:underline">
              Track All →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-border p-3 text-xs flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-bold text-forest-950">{order.id}</p>
                  <p className="text-muted-foreground">
                    {order.items.length} item(s) · {t.common.currency}
                    {order.totalInr} (Demo Request)
                  </p>
                </div>
                <Badge className="bg-leaf-100 text-forest-900 border-0 capitalize">
                  {order.status.replace(/_/g, ' ')}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border bg-white">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-extrabold text-forest-950 flex items-center gap-2">
              <Bot className="h-5 w-5 text-leaf-600" />
              {t.dashboards.supportConversations}
            </CardTitle>
            <Link href="/assistant" className="text-xs font-bold text-forest-800 hover:underline">
              Continue Chat →
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {chatHistory.slice(-3).map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl bg-cream-50 border border-border p-3 text-xs space-y-1"
              >
                <span className="font-bold uppercase text-[10px] text-forest-800">
                  {msg.role === 'user' ? 'You' : 'Agri Saathi AI'}
                </span>
                <p className="text-forest-950 line-clamp-2">{msg.content}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
