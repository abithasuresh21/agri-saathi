
import { NextResponse } from 'next/server';

interface AssistantRequestBody {
  message?: string;
  language?: 'en' | 'ta';
  hasImage?: boolean;
}

// GROQ BACKUP AI
async function getGroqReply(
  message: string,
  language: 'en' | 'ta'
): Promise<string | null> {
  const groqKey = process.env.GROQ_API_KEY;

  if (!groqKey) {
    console.error('GROQ_API_KEY is missing');
    return null;
  }

  const systemInstruction =
    language === 'ta'
      ? 'You are AGRI SAATHI, an agricultural assistant for Indian farmers. Reply in simple Tamil. Give scientifically responsible advice. Do not invent fertilizer dosages or confirm uncertain diagnoses.'
      : 'You are AGRI SAATHI, an agricultural assistant for Indian farmers. Reply in simple English. Give scientifically responsible advice. Do not invent fertilizer dosages or confirm uncertain diagnoses.';

  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: message },
          ],
        }),
        signal: AbortSignal.timeout(20000),
      }
    );

    if (!response.ok) {
      console.error(
        'Groq API Error:',
        response.status,
        await response.text()
      );
      return null;
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    return typeof reply === 'string' && reply.trim()
      ? reply.trim()
      : null;
  } catch (error) {
    console.error('Groq Request Error:', error);
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AssistantRequestBody;
    const message = (body.message ?? '').trim();
    const language = body.language === 'ta' ? 'ta' : 'en';
    const hasImage = Boolean(body.hasImage);

    if (!message && !hasImage) {
      return NextResponse.json(
        { error: 'Please enter a farming question.' },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;

    const systemInstruction =
      language === 'ta'
        ? 'You are AGRI SAATHI, a scientifically honest Indian agricultural assistant. Reply in simple Tamil. Do not invent fertilizer dosages or claim uncertain diagnoses are confirmed.'
        : 'You are AGRI SAATHI, a scientifically honest Indian agricultural assistant. Reply in simple English. Do not invent fertilizer dosages or claim uncertain diagnoses are confirmed.';

    // STEP 1: TRY GEMINI FIRST
    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemInstruction }],
              },
              contents: [
                {
                  role: 'user',
                  parts: [{ text: message }],
                },
              ],
            }),
            signal: AbortSignal.timeout(20000),
          }
        );

        const data = await res.json();

        if (res.ok) {
          const reply = data?.candidates?.[0]?.content?.parts
            ?.map((part: { text?: string }) => part.text ?? '')
            .join('')
            .trim();

          if (reply) {
            return NextResponse.json({
              reply,
              mode: 'live-ai',
              language,
            });
          }
        }

        console.error('Gemini API Error:', res.status, data);
      } catch (error) {
        console.error('Gemini Request Error:', error);
      }
    } else {
      console.error('GEMINI_API_KEY is missing');
    }

    // STEP 2: GEMINI FAILED, TRY GROQ BACKUP
    console.log('Trying Groq backup AI...');

    const groqReply = await getGroqReply(message, language);

    if (groqReply) {
      return NextResponse.json({
        reply: groqReply,
        mode: 'groq-backup',
        language,
      });
    }

    // STEP 3: BOTH AI PROVIDERS FAILED
    return NextResponse.json(
      {
        error: 'Both AI services are currently unavailable. Please try again later.',
      },
      { status: 503 }
    );

  } catch (error) {
    console.error('Chat API Error:', error);

    return NextResponse.json(
      { error: 'Unable to process assistant request.' },
      { status: 500 }
    );
  }
}
