'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAgri } from '@/context/AgriContext';
import { agriService } from '@/services/agriService';
import { CROP_OPTIONS, GROWTH_STAGE_OPTIONS, SYMPTOM_OPTIONS } from '@/data/diagnosis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import {
  Upload,
  Stethoscope,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  Loader2,
  Leaf,
  AlertTriangle,
  Camera,
  Trash2,
} from 'lucide-react';
import type { DiagnosisResult } from '@/types/agri';

export default function CropDiagnosisPage() {
  const { t, user } = useAgri();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [cropName, setCropName] = useState<string>(CROP_OPTIONS[0]);
  const [growthStage, setGrowthStage] = useState<string>(GROWTH_STAGE_OPTIONS[1]);
  const [location, setLocation] = useState<string>(user?.location ?? 'Thanjavur, Tamil Nadu');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, or WEBP).');
      return;
    }
    setError(null);
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSamplePhoto = () => {
    setError(null);
    setImagePreview('/images/crop-leaf-sample.jpg');
    setImageName('sample-tomato-early-blight-leaf.jpg');
    setCropName('Tomato');
    setGrowthStage('Vegetative / Tillering');
    setSelectedSymptoms([
      'Brown concentric spots on older leaves',
      'Yellow halo around leaf spots',
    ]);
  };

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview && selectedSymptoms.length === 0) {
      setError('Please upload a plant/leaf photograph or select at least one observed symptom.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await agriService.analyzeCropIssue({
        cropName,
        growthStage,
        location,
        selectedSymptoms,
        notes,
        hasImage: Boolean(imagePreview),
        imageName: imageName || undefined,
      });
      setResult(res);
    } catch {
      setError('Unable to process diagnosis right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="space-y-2 max-w-3xl">
        <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
          <Stethoscope className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
          Guided Crop Inspection
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-950">
          {t.diagnosis.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">{t.diagnosis.subtitle}</p>
      </div>

      {/* Prominent Scientific Caution Banner */}
      <Alert className="border-amber-300 bg-harvest-100 text-forest-950 rounded-2xl">
        <ShieldAlert className="h-5 w-5 text-harvest-500" />
        <AlertTitle className="font-bold text-forest-950">
          Visual Inspection Is Not a Confirmed Diagnosis
        </AlertTitle>
        <AlertDescription className="text-sm text-forest-900/90 mt-1">
          {t.diagnosis.disclaimerBanner}
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Input Form */}
        <Card className="lg:col-span-5 rounded-2xl border-border bg-white shadow-xs">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold text-forest-950">
              {t.diagnosis.uploadTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Image Upload Box */}
              <div className="space-y-3">
                {imagePreview ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-cream-100">
                    <Image
                      src={imagePreview}
                      alt="Uploaded crop leaf for inspection"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 rounded-lg bg-forest-950/80 px-3 py-1.5 text-xs text-white">
                      <span className="truncate">{imageName}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setImageName('');
                        }}
                        aria-label="Remove uploaded image"
                        className="text-red-200 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="leaf-photo-upload"
                    className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-leaf-600/40 bg-cream-50 p-6 text-center hover:bg-leaf-100/40 transition"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-100 text-forest-800">
                      <Upload className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-bold text-forest-950">
                      Tap to upload plant or leaf photo
                    </span>
                    <span className="text-xs text-muted-foreground">{t.diagnosis.uploadHint}</span>
                    <input
                      id="leaf-photo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleUseSamplePhoto}
                  className="w-full min-h-11 rounded-xl border-leaf-600/40 text-forest-900 hover:bg-leaf-100/50 text-xs font-bold"
                >
                  <Camera className="mr-2 h-4 w-4 text-leaf-600" />
                  {t.diagnosis.useSamplePhoto}
                </Button>
              </div>

              {/* Crop, Stage, Location */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="diag-crop">{t.diagnosis.cropLabel}</Label>
                  <select
                    id="diag-crop"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    className="w-full min-h-12 rounded-xl border border-input bg-white px-3 text-sm font-medium"
                  >
                    {CROP_OPTIONS.map((crop) => (
                      <option key={crop} value={crop}>
                        {crop}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="diag-stage">{t.diagnosis.stageLabel}</Label>
                  <select
                    id="diag-stage"
                    value={growthStage}
                    onChange={(e) => setGrowthStage(e.target.value)}
                    className="w-full min-h-12 rounded-xl border border-input bg-white px-3 text-sm font-medium"
                  >
                    {GROWTH_STAGE_OPTIONS.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="diag-location">{t.diagnosis.locationLabel}</Label>
                <Input
                  id="diag-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Thanjavur, Tamil Nadu"
                  className="min-h-12 rounded-xl"
                />
              </div>

              {/* Symptoms Checklist */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-semibold text-forest-950">
                  {t.diagnosis.symptomsLabel}
                </legend>
                <div className="grid gap-2">
                  {SYMPTOM_OPTIONS.map((symptom) => {
                    const checked = selectedSymptoms.includes(symptom);
                    const cid = `sym-${symptom.slice(0, 12).replace(/\W+/g, '')}`;
                    return (
                      <label
                        key={symptom}
                        htmlFor={cid}
                        className={`flex items-center gap-3 rounded-xl border p-3 text-xs sm:text-sm cursor-pointer transition ${
                          checked
                            ? 'border-forest-700 bg-leaf-100/70 font-semibold text-forest-950'
                            : 'border-border bg-cream-50 hover:bg-cream-100'
                        }`}
                      >
                        <Checkbox
                          id={cid}
                          checked={checked}
                          onCheckedChange={() => toggleSymptom(symptom)}
                        />
                        <span>{symptom}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="space-y-1.5">
                <Label htmlFor="diag-notes">{t.diagnosis.notesLabel}</Label>
                <Textarea
                  id="diag-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Spread started after 3 days of heavy rain; affects lower leaves first..."
                  className="rounded-xl"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t.diagnosis.analyzing}
                  </>
                ) : (
                  <>
                    <Stethoscope className="mr-2 h-4 w-4" />
                    {t.diagnosis.analyzeButton}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-5">
          {!result && !loading && (
            <Card className="rounded-2xl border-dashed border-2 border-border bg-cream-50/70">
              <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf-100 text-forest-800">
                  <Stethoscope className="h-7 w-7" />
                </div>
                <h2 className="text-xl font-bold text-forest-950">{t.diagnosis.emptyStateTitle}</h2>
                <p className="text-sm text-muted-foreground max-w-md">{t.diagnosis.emptyStateDesc}</p>
              </CardContent>
            </Card>
          )}

          {loading && (
            <Card className="rounded-2xl border-border bg-white">
              <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-3">
                <Loader2 className="h-8 w-8 animate-spin text-leaf-600" />
                <p className="text-sm font-semibold text-forest-900">{t.diagnosis.analyzing}</p>
              </CardContent>
            </Card>
          )}

          {result && !loading && (
            <>
              {/* Confirmed Farmer Observations (Strictly separated from AI guesses) */}
              <Card className="rounded-2xl border-leaf-600/30 bg-leaf-100/50">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base font-bold text-forest-950">
                    <CheckCircle2 className="h-5 w-5 text-leaf-600" />
                    {t.diagnosis.confirmedTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2 text-sm">
                  <div>
                    <span className="text-xs text-muted-foreground block">Crop & Stage</span>
                    <strong className="text-forest-950">
                      {result.confirmedObservations.cropName} · {result.confirmedObservations.growthStage}
                    </strong>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Location & Photo</span>
                    <strong className="text-forest-950">
                      {result.confirmedObservations.location} ·{' '}
                      {result.confirmedObservations.imageProvided
                        ? `Photo attached (${result.confirmedObservations.imageName})`
                        : 'No photo uploaded'}
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-xs text-muted-foreground block mb-1">
                      Farmer-Reported Symptoms
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.confirmedObservations.reportedSymptoms.length > 0 ? (
                        result.confirmedObservations.reportedSymptoms.map((sym) => (
                          <Badge key={sym} variant="secondary" className="bg-white text-forest-900">
                            {sym}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground">No specific checkbox selected</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Possibilities */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-harvest-500" />
                  <h2 className="text-lg font-extrabold text-forest-950">
                    {t.diagnosis.aiPossibilitiesTitle}
                  </h2>
                </div>

                {result.possibilities.map((item, idx) => (
                  <Card key={idx} className="rounded-2xl border-border bg-white shadow-xs">
                    <CardContent className="p-5 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <Badge className="mb-1.5 bg-cream-200 text-forest-950 border-0 text-xs">
                            {item.conditionType}
                          </Badge>
                          <h3 className="text-lg font-extrabold text-forest-950">
                            {item.conditionName}
                          </h3>
                        </div>
                        <div className="sm:text-right min-w-36 space-y-1">
                          <span className="text-xs font-bold text-forest-800 block">
                            Confidence: {item.confidenceLevel} (~{item.confidencePercent}%)
                          </span>
                          <Progress value={item.confidencePercent} className="h-2 bg-cream-200" />
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2 text-sm">
                        <div className="rounded-xl bg-cream-50 p-3.5 space-y-1.5">
                          <h4 className="font-bold text-forest-950">{t.diagnosis.possibleCauses}</h4>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                            {item.possibleCauses.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-leaf-100/50 p-3.5 space-y-1.5">
                          <h4 className="font-bold text-forest-950">
                            {t.diagnosis.recommendedActions}
                          </h4>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-forest-900">
                            {item.recommendedActions.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="rounded-xl border border-leaf-600/30 bg-white p-3.5 space-y-1.5">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-leaf-600 flex items-center gap-1.5">
                          <Leaf className="h-4 w-4" />
                          {t.diagnosis.naturalOptions}
                        </h4>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-forest-900">
                          {item.naturalOptions.map((n, i) => (
                            <li key={i}>{n}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 space-y-1">
                        <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                          <AlertTriangle className="h-4 w-4" />
                          {t.diagnosis.precautions}
                        </h4>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-amber-950">
                          {item.precautions.map((p, i) => (
                            <li key={i}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="rounded-2xl border-border bg-forest-950 text-cream-50">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-cream-100">{result.whenToSeekExpert}</p>
                  <Link
                    href="/assistant"
                    className={buttonVariants({
                      className: 'min-h-11 bg-leaf-600 hover:bg-leaf-500 text-white shrink-0 font-bold',
                    })}
                  >
                    Discuss in AI Assistant
                  </Link>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
