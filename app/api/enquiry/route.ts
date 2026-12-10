import { NextRequest, NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/enquiry-schema';

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateStore = new Map<string, RateEntry>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          'Please check the highlighted fields and try again.',
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject honeypot hits
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Submission rejected.' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Too many enquiries sent from this connection. Please wait a few minutes or message via WhatsApp.',
      },
      { status: 429 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Email delivery is not configured yet. Please send your message via WhatsApp or direct email below.',
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'New enquiry from MDP Solutions',
        from_name: data.name,
        email: data.email,
        phone: data.phone || 'Not provided',
        service: data.service,
        timeline: data.timeline,
        message: data.details,
      }),
    });

    const result = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || !result.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Could not deliver your enquiry right now. Please try again or reach out via WhatsApp.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Network error while sending your enquiry. Please try again or use WhatsApp.',
      },
      { status: 502 }
    );
  }
}
