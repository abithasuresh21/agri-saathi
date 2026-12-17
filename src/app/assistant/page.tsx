'use client';

import React, { useRef, useState } from 'react';
import { useAgri } from '@/context/AgriContext';
import { FUTURE_INDIAN_LANGUAGES } from '@/i18n';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Bot,
  Send,
  Mic,
  MicOff,
  ImagePlus,
  Trash2,
  Sparkles,
  User,
  Info,
  Loader2,
  X,
} from 'lucide-react';

let msgCounter = 0;
function nextMsgId(prefix: string) {
  msgCounter += 1;
  return `${prefix}-${msgCounter}`;
}

const SUGGESTED_QUESTIONS = {
  en: [
    'What is a natural alternative to Urea for paddy?',
    'My tomato leaves have brown concentric spots — what should I check?',
    'How much neem oil should I spray for whiteflies?',
    'How can I save irrigation water during dry weather?',
  ],
  ta: [
    'நெல்லுக்கு யூரியாவிற்கு இயற்கை மாற்று என்ன?',
    'தக்காளி இலையில் பழுப்பு புள்ளிகள் உள்ளன — என்ன செய்ய வேண்டும்?',
    'வெள்ளை ஈ கட்டுப்படுத்த வேப்பெண்ணெய் எவ்வளவு தெளிக்க வேண்டும்?',
    'வறண்ட காலத்தில் பாசன நீரை எப்படி சேமிப்பது?',
  ],
};

export default function AssistantPage() {
  const { language, t, chatHistory, setChatHistory, clearChatHistory } = useAgri();
  const [input, setInput] = useState('');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const lastAssistantMode =
    [...chatHistory].reverse().find((m) => m.role === 'assistant')?.mode ?? 'demo-knowledge';

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text && !attachmentName) return;

    setError(null);
    const userMsg = {
      id: nextMsgId('u'),
      role: 'user' as const,
      content: text || `Attached plant photo: ${attachmentName}`,
      timestamp: '',
      language,
      attachmentName: attachmentName ?? undefined,
    };

    setChatHistory((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    const hadImage = Boolean(attachmentName);
    setAttachmentName(null);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          hasImage: hadImage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Assistant request failed');
      }

      setChatHistory((prev) => [
        ...prev,
        {
          id: nextMsgId('a'),
          role: 'assistant',
          content: data.reply,
          timestamp: '',
          language,
          mode: data.mode,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reach assistant endpoint.');
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceToggle = () => {
    setVoiceNote(null);
    type SpeechRecognitionCtor = new () => {
      lang: string;
      interimResults: boolean;
      onresult: (event: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!Recognition) {
      setVoiceNote(
        'Voice recognition is not supported in this browser. Please type your question or try Chrome/Edge.'
      );
      return;
    }

    try {
      const rec = new Recognition();
      rec.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      rec.interimResults = false;
      setListening(true);
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => {
        setListening(false);
        setVoiceNote('Microphone permission denied or speech unavailable.');
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
      setVoiceNote('Unable to start microphone input.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-leaf-100 text-forest-900 border-0 font-semibold">
              <Bot className="mr-1.5 h-3.5 w-3.5 text-leaf-600" />
              Server-Side Secured Endpoint
            </Badge>
            <Badge variant="outline" className="text-[11px]">
              English & தமிழ் Active · Ready for{' '}
              {FUTURE_INDIAN_LANGUAGES.map((l) => l.code.toUpperCase()).join(', ')}
            </Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-950">
            {t.assistant.title}
          </h1>
          <p className="text-sm text-muted-foreground">{t.assistant.subtitle}</p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={clearChatHistory}
          className="min-h-11 rounded-xl text-xs font-bold self-start sm:self-auto"
        >
          <Trash2 className="mr-1.5 h-4 w-4" />
          {t.assistant.clearChat}
        </Button>
      </div>

      {/* Mode Transparency Notice */}
      <Alert className="border-border bg-cream-100 text-forest-950 rounded-2xl">
        <Info className="h-4 w-4 text-forest-800" />
        <AlertDescription className="text-xs sm:text-sm">
          {lastAssistantMode === 'live-ai' ? t.assistant.liveNotice : t.assistant.demoNotice}
        </AlertDescription>
      </Alert>

      {/* Suggested Questions */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-harvest-500" />
          {t.assistant.suggestedTitle}
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS[language].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className="rounded-xl border border-border bg-white px-3 py-2 text-left text-xs font-semibold text-forest-900 hover:bg-leaf-100/60 hover:border-leaf-600 transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Panel */}
      <Card className="rounded-3xl border-border bg-white shadow-xs overflow-hidden">
        <CardContent className="p-0 flex flex-col">
          {/* Messages */}
          <div className="h-[420px] overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4 bg-cream-50/50">
            {chatHistory.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isUser ? 'bg-forest-800 text-white' : 'bg-leaf-100 text-forest-900'
                    }`}
                  >
                    {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-forest-800 text-white rounded-tr-xs'
                        : 'bg-white border border-border text-forest-950 rounded-tl-xs'
                    }`}
                  >
                    {msg.attachmentName && (
                      <div className="mb-2 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold">
                        <ImagePlus className="h-3.5 w-3.5" />
                        {msg.attachmentName}
                      </div>
                    )}
                    <p className="whitespace-pre-line">{msg.content}</p>
                    {!isUser && msg.mode && (
                      <span className="mt-2 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {msg.mode === 'live-ai' ? 'Live Server AI' : 'Curated Agronomy Mode'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-leaf-600" />
                Preparing guidance...
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-border bg-white p-3 sm:p-4 space-y-2.5">
            {attachmentName && (
              <div className="inline-flex items-center gap-2 rounded-lg bg-leaf-100 px-3 py-1.5 text-xs font-bold text-forest-900">
                <ImagePlus className="h-3.5 w-3.5" />
                {attachmentName}
                <button
                  type="button"
                  onClick={() => setAttachmentName(null)}
                  aria-label="Remove attached photo"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {voiceNote && (
              <p role="status" className="text-xs font-medium text-amber-800">
                {voiceNote}
              </p>
            )}
            {error && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {error}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2"
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setAttachmentName(file.name);
                }}
              />

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => fileRef.current?.click()}
                aria-label={t.assistant.attachImage}
                title={t.assistant.attachImage}
                className="h-12 w-12 rounded-xl shrink-0"
              >
                <ImagePlus className="h-5 w-5 text-forest-800" />
              </Button>

              <Button
                type="button"
                variant={listening ? 'default' : 'outline'}
                size="icon"
                onClick={handleVoiceToggle}
                aria-label={t.assistant.voiceInput}
                title={t.assistant.voiceInput}
                className={`h-12 w-12 rounded-xl shrink-0 ${
                  listening ? 'bg-harvest-500 text-white' : ''
                }`}
              >
                {listening ? (
                  <MicOff className="h-5 w-5" />
                ) : (
                  <Mic className="h-5 w-5 text-forest-800" />
                )}
              </Button>

              <label htmlFor="ai-chat-input" className="sr-only">
                {t.assistant.inputPlaceholder}
              </label>
              <Input
                id="ai-chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={t.assistant.inputPlaceholder}
                className="min-h-12 flex-1 rounded-xl"
              />

              <Button
                type="submit"
                disabled={loading}
                className="min-h-12 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-bold px-5 shrink-0"
              >
                <Send className="mr-1.5 h-4 w-4" />
                {t.assistant.sendButton}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
