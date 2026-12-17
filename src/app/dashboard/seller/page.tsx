'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAgri } from '@/context/AgriContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Store,
  PlusCircle,
  Package,
  ClipboardList,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import type { OrderStatus, ProductCategory } from '@/types/agri';

const PRESET_IMAGES: { label: string; path: string }[] = [
  { label: 'Vermicompost Sack Photo', path: '/images/prod-vermicompost.jpg' },
  { label: 'Neem Oil & Cake Photo', path: '/images/prod-neem.jpg' },
  { label: 'Seeds & Pulses Photo', path: '/images/prod-seeds.jpg' },
  { label: 'Biofertilizer Bottles Graphic', path: '/images/prod-biofertilizer.svg' },
  { label: 'Sprayer Equipment Graphic', path: '/images/prod-sprayer.svg' },
];

export default function SellerDashboardPage() {
  const {
    t,
    user,
    products,
    addSellerProduct,
    updateProductInventory,
    orders,
    updateOrderStatus,
    enquiries,
    replyToEnquiry,
  } = useAgri();

  // New Product Form State
  const [name, setName] = useState('');
  const [nameTa, setNameTa] = useState('');
  const [category, setCategory] = useState<ProductCategory>('natural-fertilizers');
  const [priceInr, setPriceInr] = useState('450');
  const [unit, setUnit] = useState('25 kg Bag');
  const [stockCount, setStockCount] = useState('30');
  const [shortDescription, setShortDescription] = useState('');
  const [suitableCropsText, setSuitableCropsText] = useState('Paddy, Tomato');
  const [imagePath, setImagePath] = useState(PRESET_IMAGES[0].path);
  const [formMsg, setFormMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Enquiry Reply State
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImagePath(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(priceInr);
    const parsedStock = Number(stockCount);
    if (!name.trim() || !shortDescription.trim() || parsedPrice <= 0 || parsedStock < 0) {
      setFormError('Please enter a valid product title, description, price (> 0), and stock.');
      return;
    }
    setFormError(null);

    addSellerProduct({
      name: name.trim(),
      nameTa: nameTa.trim() || name.trim(),
      category,
      shortDescription: shortDescription.trim(),
      description: shortDescription.trim(),
      priceInr: parsedPrice,
      unit: unit.trim() || '1 Unit',
      image: imagePath,
      sellerId: user?.id ?? 'seller-1',
      sellerName: user?.storeName ?? 'Cauvery Green Organics FPO',
      sellerVerified: true,
      location: user?.location ?? 'Thanjavur, Tamil Nadu',
      stockCount: parsedStock,
      deliveryEstimate: '2–3 days local dispatch',
      suitableCrops: suitableCropsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      isNaturalInput: category !== 'equipment',
    });

    setName('');
    setNameTa('');
    setShortDescription('');
    setFormMsg('Product added! It is now live in the Marketplace.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge className="bg-harvest-100 text-forest-950 border border-amber-300 font-semibold mb-1.5">
            <Store className="mr-1.5 h-3.5 w-3.5 text-harvest-500" />
            {user?.storeName ?? 'Cauvery Green Organics FPO'}
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-950">
            {t.dashboards.sellerTitle}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{t.dashboards.sellerSubtitle}</p>
        </div>

        <Link
          href="/marketplace"
          className={buttonVariants({
            variant: 'outline',
            className: 'min-h-11 rounded-xl font-bold text-xs',
          })}
        >
          Preview Live Marketplace
        </Link>
      </div>

      <Tabs defaultValue="inventory" className="space-y-5">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto bg-cream-100 p-1 rounded-2xl">
          <TabsTrigger value="inventory" className="min-h-11 rounded-xl font-bold text-xs sm:text-sm">
            <Package className="mr-1.5 h-4 w-4" />
            {t.dashboards.manageInventory}
          </TabsTrigger>
          <TabsTrigger value="add" className="min-h-11 rounded-xl font-bold text-xs sm:text-sm">
            <PlusCircle className="mr-1.5 h-4 w-4" />
            {t.dashboards.addProduct}
          </TabsTrigger>
          <TabsTrigger value="orders" className="min-h-11 rounded-xl font-bold text-xs sm:text-sm">
            <ClipboardList className="mr-1.5 h-4 w-4" />
            Orders ({orders.length})
          </TabsTrigger>
          <TabsTrigger value="enquiries" className="min-h-11 rounded-xl font-bold text-xs sm:text-sm">
            <MessageSquare className="mr-1.5 h-4 w-4" />
            Enquiries ({enquiries.length})
          </TabsTrigger>
        </TabsList>

        {/* Manage Inventory & Prices */}
        <TabsContent value="inventory" className="space-y-3">
          {products.map((prod) => (
            <Card key={prod.id} className="rounded-2xl border-border bg-white">
              <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-100">
                    <Image src={prod.image} alt={prod.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-forest-950 truncate">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {prod.unit} · {prod.category}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="space-y-1">
                    <Label htmlFor={`price-${prod.id}`} className="text-[11px] text-muted-foreground">
                      Price (₹)
                    </Label>
                    <Input
                      id={`price-${prod.id}`}
                      type="number"
                      min={1}
                      value={prod.priceInr}
                      onChange={(e) =>
                        updateProductInventory(prod.id, {
                          priceInr: Math.max(1, Number(e.target.value) || 0),
                        })
                      }
                      className="w-28 min-h-10 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor={`stock-${prod.id}`} className="text-[11px] text-muted-foreground">
                      Stock Qty
                    </Label>
                    <Input
                      id={`stock-${prod.id}`}
                      type="number"
                      min={0}
                      value={prod.stockCount}
                      onChange={(e) =>
                        updateProductInventory(prod.id, {
                          stockCount: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-24 min-h-10 rounded-xl"
                    />
                  </div>

                  <Badge
                    className={`mt-4 border-0 ${
                      prod.stockCount > 0
                        ? 'bg-leaf-100 text-forest-900'
                        : 'bg-red-100 text-red-900'
                    }`}
                  >
                    {prod.stockCount > 0 ? 'Available' : 'Out of Stock'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Add Product Form */}
        <TabsContent value="add">
          <Card className="rounded-2xl border-border bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-extrabold text-forest-950">
                List a New Farming Product
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-name">Product Name (English) *</Label>
                    <Input
                      id="sell-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Panchagavya Organic Growth Tonic (1L)"
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-name-ta">Product Name (Tamil - optional)</Label>
                    <Input
                      id="sell-name-ta"
                      value={nameTa}
                      onChange={(e) => setNameTa(e.target.value)}
                      placeholder="பஞ்சகவ்யா இயற்கை வளர்ச்சி ஊக்கி"
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="sell-cat">Category</Label>
                    <select
                      id="sell-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ProductCategory)}
                      className="w-full min-h-12 rounded-xl border border-input bg-white px-3 text-sm"
                    >
                      <option value="natural-fertilizers">Natural Fertilizers</option>
                      <option value="pest-management">Pest Management</option>
                      <option value="biofertilizers">Biofertilizers</option>
                      <option value="seeds">Seeds</option>
                      <option value="equipment">Equipment</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-price">Price (₹) *</Label>
                    <Input
                      id="sell-price"
                      type="number"
                      min={1}
                      required
                      value={priceInr}
                      onChange={(e) => setPriceInr(e.target.value)}
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-stock">Stock Count *</Label>
                    <Input
                      id="sell-stock"
                      type="number"
                      min={0}
                      required
                      value={stockCount}
                      onChange={(e) => setStockCount(e.target.value)}
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-unit">Pack Size / Unit</Label>
                    <Input
                      id="sell-unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="e.g. 25 kg Bag / 1 Litre Bottle"
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-crops">Suitable Crops (comma-separated)</Label>
                    <Input
                      id="sell-crops"
                      value={suitableCropsText}
                      onChange={(e) => setSuitableCropsText(e.target.value)}
                      className="min-h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 items-end">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-preset-img">Choose Product Photograph</Label>
                    <select
                      id="sell-preset-img"
                      value={imagePath}
                      onChange={(e) => setImagePath(e.target.value)}
                      className="w-full min-h-12 rounded-xl border border-input bg-white px-3 text-sm"
                    >
                      {PRESET_IMAGES.map((img) => (
                        <option key={img.path} value={img.path}>
                          {img.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-upload-img">Or Upload Custom Product Photo</Label>
                    <Input
                      id="sell-upload-img"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="min-h-12 rounded-xl pt-2.5"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="sell-desc">Product Description & Usage Summary *</Label>
                  <Textarea
                    id="sell-desc"
                    rows={3}
                    required
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    placeholder="Describe natural ingredients, batch preparation, and farmer application..."
                    className="rounded-xl"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-semibold text-destructive">
                    {formError}
                  </p>
                )}
                {formMsg && (
                  <p role="status" className="text-sm font-semibold text-leaf-600 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    {formMsg}
                  </p>
                )}

                <Button
                  type="submit"
                  className="min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold px-6"
                >
                  Publish Product to Marketplace
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Incoming Orders */}
        <TabsContent value="orders" className="space-y-3">
          {orders.map((order) => (
            <Card key={order.id} className="rounded-2xl border-border bg-white">
              <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-forest-950">{order.id}</span>
                    <Badge className="bg-amber-100 text-amber-950 border-0 text-[11px]">
                      Demo Request
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Buyer: {order.buyerName} ({order.buyerPhone}) · {order.deliveryAddress}
                  </p>
                  <p className="text-xs font-semibold text-forest-900">
                    {order.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')} — Total{' '}
                    {t.common.currency}
                    {order.totalInr}
                  </p>
                </div>

                <div className="space-y-1 shrink-0">
                  <Label htmlFor={`ord-status-${order.id}`} className="text-[11px] text-muted-foreground">
                    Update Order Status
                  </Label>
                  <select
                    id={`ord-status-${order.id}`}
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                    className="min-h-11 rounded-xl border border-input bg-cream-50 px-3 text-xs font-bold text-forest-950"
                  >
                    <option value="requested">Requested</option>
                    <option value="confirmed_by_seller">Confirmed by Seller</option>
                    <option value="packed">Packed</option>
                    <option value="dispatched">Dispatched</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Buyer Enquiries */}
        <TabsContent value="enquiries" className="space-y-3">
          {enquiries.map((enq) => (
            <Card key={enq.id} className="rounded-2xl border-border bg-white">
              <CardContent className="p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold text-forest-950">{enq.productName}</p>
                    <p className="text-xs text-muted-foreground">
                      From {enq.buyerName} · {enq.buyerLocation}
                    </p>
                  </div>
                  <Badge
                    className={`border-0 ${
                      enq.status === 'replied'
                        ? 'bg-leaf-100 text-forest-900'
                        : 'bg-amber-100 text-amber-950'
                    }`}
                  >
                    {enq.status === 'replied' ? 'Replied' : 'Awaiting Reply'}
                  </Badge>
                </div>

                <p className="rounded-xl bg-cream-50 p-3 text-sm text-forest-950">
                  &ldquo;{enq.message}&rdquo;
                </p>

                {enq.reply ? (
                  <div className="rounded-xl bg-leaf-100/60 p-3 text-xs text-forest-950">
                    <strong>Your Reply:</strong> {enq.reply}
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      value={replyDrafts[enq.id] ?? ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [enq.id]: e.target.value }))
                      }
                      placeholder="Write a helpful reply to the farmer..."
                      className="min-h-11 rounded-xl flex-1"
                    />
                    <Button
                      type="button"
                      onClick={() => {
                        const txt = (replyDrafts[enq.id] ?? '').trim();
                        if (!txt) return;
                        replyToEnquiry(enq.id, txt);
                      }}
                      className="min-h-11 rounded-xl bg-forest-800 text-white text-xs font-bold"
                    >
                      Send Reply
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
