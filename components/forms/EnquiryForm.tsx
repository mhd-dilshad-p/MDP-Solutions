'use client';

import Image from 'next/image';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Layers,
  Loader2,
  Mail,
  Pencil,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { ActionButton, ButtonLink } from '@/components/ui/Button';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';
import {
  enquirySchema,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/lib/enquiry-schema';

type FieldName = 'name' | 'email' | 'phone' | 'service' | 'details' | 'timeline';

interface EnquiryFormProps {
  compact?: boolean;
  defaultService?: (typeof SERVICE_OPTIONS)[number];
}

export function EnquiryForm({
  compact = false,
  defaultService = 'Mobile app',
}: EnquiryFormProps) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    service: defaultService as string,
    details: '',
    timeline: 'Within 1 month' as string,
    website: '',
  });

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');

  const inputBase =
    'border-[var(--border-sage)] bg-[var(--ivory)] text-[var(--charcoal)] placeholder:text-[rgba(23,35,29,0.45)] focus:border-[var(--emerald)] focus:bg-white';
  const labelStyle = 'text-[var(--charcoal)]';
  const mutedStyle = 'text-[var(--charcoal-muted)]';
  const errorTextStyle = 'text-[#9B1C1C]';

  function validateField(name: FieldName, nextValues = values): string | undefined {
    const parsed = enquirySchema.safeParse(nextValues);
    if (parsed.success) return undefined;
    const issue = parsed.error.issues.find((i) => i.path[0] === name);
    return issue?.message;
  }

  function handleChange(field: FieldName, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      const msg = validateField(field, nextValues);
      setErrors((prev) => {
        const copy = { ...prev };
        if (msg) copy[field] = msg;
        else delete copy[field];
        return copy;
      });
    }
  }

  function handleBlur(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values);
    setErrors((prev) => {
      const copy = { ...prev };
      if (msg) copy[field] = msg;
      else delete copy[field];
      return copy;
    });
  }

  async function submitPayload() {
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<FieldName, string>> = {};
      const fieldOrder: FieldName[] = [
        'name',
        'email',
        'phone',
        'service',
        'details',
        'timeline',
      ];
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setTouched({
        name: true,
        email: true,
        phone: true,
        service: true,
        details: true,
        timeline: true,
      });

      const firstInvalid = fieldOrder.find((f) => nextErrors[f]);
      if (firstInvalid) {
        const el = document.getElementById(`${formId}-${firstInvalid}`);
        el?.focus();
      }
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setServerError(
          data.error ||
            'Could not send your message right now. You can retry or contact me on WhatsApp or email.'
        );
        return;
      }

      setStatus('success');
      setErrors({});
    } catch {
      setStatus('error');
      setServerError(
        'Network error while sending your enquiry. Please try again or reach out directly via WhatsApp or email.'
      );
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submitPayload();
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[var(--border-sage)] bg-[var(--mint)] p-6 text-[var(--charcoal)] sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <LottiePlayer
            src="/animations/email-enquiry.json"
            loop={false}
            eager
            className="h-12 w-12 shrink-0"
            fallback={
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-[var(--emerald-accessible)]"
                aria-hidden="true"
              />
            }
          />
          <div>
            <h3 className="font-display text-2xl font-semibold">
              Thanks, I&apos;ll get back to you soon.
            </h3>
            <p className={`mt-2 text-sm sm:text-base ${mutedStyle}`}>
              {siteConfig.responseTimeNote} If your timeline is urgent, feel free to
              send a quick message on WhatsApp as well.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={getWhatsAppUrl()} external variant="emerald">
                <Image
                  src="/icons/social/whatsapp.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                />
                Chat on WhatsApp
              </ButtonLink>
              <ActionButton
                variant="outline-light"
                className="bg-white"
                onClick={() => {
                  setValues({
                    name: '',
                    email: '',
                    phone: '',
                    service: defaultService,
                    details: '',
                    timeline: 'Within 1 month',
                    website: '',
                  });
                  setTouched({});
                  setStatus('idle');
                }}
              >
                Send another enquiry
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Project enquiry"
      className="space-y-5"
    >
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-name`}
            className={`text-sm font-medium ${labelStyle}`}
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <User
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42544B]"
            />
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              placeholder="Your name"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-err` : undefined}
              className={`min-h-[48px] w-full rounded-xl border py-3 pl-10 pr-4 text-base transition-colors ${inputBase}`}
            />
          </div>
          {errors.name && touched.name ? (
            <p id={`${formId}-name-err`} className={`text-xs font-medium ${errorTextStyle}`}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-email`}
            className={`text-sm font-medium ${labelStyle}`}
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42544B]"
            />
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="you@company.com"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formId}-email-err` : undefined}
              className={`min-h-[48px] w-full rounded-xl border py-3 pl-10 pr-4 text-base transition-colors ${inputBase}`}
            />
          </div>
          {errors.email && touched.email ? (
            <p id={`${formId}-email-err`} className={`text-xs font-medium ${errorTextStyle}`}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-phone`}
            className={`text-sm font-medium ${labelStyle}`}
          >
            Phone or WhatsApp <span className={`font-normal ${mutedStyle}`}>(optional)</span>
          </label>
          <div className="relative">
            <Phone
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42544B]"
            />
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              className={`min-h-[48px] w-full rounded-xl border py-3 pl-10 pr-4 text-base transition-colors ${inputBase}`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-service`}
            className={`text-sm font-medium ${labelStyle}`}
          >
            What do you need? <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <Layers
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F5132]"
            />
            <select
              id={`${formId}-service`}
              name="service"
              required
              value={values.service}
              onChange={(e) => handleChange('service', e.target.value)}
              onBlur={() => handleBlur('service')}
              aria-invalid={Boolean(errors.service)}
              className={`min-h-[48px] w-full appearance-none rounded-xl border py-3 pl-10 pr-10 text-base transition-colors ${inputBase}`}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-timeline`}
          className={`text-sm font-medium ${labelStyle}`}
        >
          Timeline <span aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <Calendar
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42544B]"
          />
          <select
            id={`${formId}-timeline`}
            name="timeline"
            required
            value={values.timeline}
            onChange={(e) => handleChange('timeline', e.target.value)}
            onBlur={() => handleBlur('timeline')}
            aria-invalid={Boolean(errors.timeline)}
            className={`min-h-[48px] w-full appearance-none rounded-xl border py-3 pl-10 pr-10 text-base transition-colors ${inputBase}`}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-details`}
          className={`text-sm font-medium ${labelStyle}`}
        >
          Tell me about your project <span aria-hidden="true">*</span>
        </label>
        <p id={`${formId}-details-hint`} className={`text-xs ${mutedStyle}`}>
          Share what you want to build, who will use it, and any screens or features you already have in mind (minimum 20 characters).
        </p>
        <div className="relative">
          <Pencil
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#0F5132]"
          />
          <textarea
            id={`${formId}-details`}
            name="details"
            required
            minLength={20}
            rows={compact ? 4 : 5}
            placeholder="Example: A mobile app for tracking customer service requests with an admin web panel..."
            value={values.details}
            onChange={(e) => handleChange('details', e.target.value)}
            onBlur={() => handleBlur('details')}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={
              errors.details
                ? `${formId}-details-hint ${formId}-details-err`
                : `${formId}-details-hint`
            }
            className={`min-h-[120px] w-full resize-y rounded-xl border py-3 pl-10 pr-4 text-base transition-colors ${inputBase}`}
          />
        </div>
        {errors.details && touched.details ? (
          <p id={`${formId}-details-err`} className={`text-xs font-medium ${errorTextStyle}`}>
            {errors.details}
          </p>
        ) : null}
      </div>

      {status === 'error' && serverError ? (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-[#9B1C1C]/30 bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium">{serverError}</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={submitPayload}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-current px-3 py-1 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry
                </button>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-current px-3 py-1 text-xs font-semibold"
                >
                  <Image
                    src="/icons/social/whatsapp.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 shrink-0 rounded-[3px] object-contain"
                  />
                  WhatsApp
                </a>
                <a
                  href={getMailtoUrl('Project enquiry')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-current px-3 py-1 text-xs font-semibold"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:gap-5">
        <ActionButton
          type="submit"
          variant="emerald"
          disabled={status === 'submitting'}
          className="w-full shrink-0 rounded-full bg-[linear-gradient(90deg,#0A4528_0%,#147A43_100%)] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_28px_-12px_rgba(21,155,85,0.48)] hover:brightness-110 sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <LottiePlayer
                src="/animations/sending-loading.json"
                loop
                eager
                className="h-5 w-5 shrink-0"
                fallback={<Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              />
              Sending enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send enquiry</span>
              <ArrowUpRight className="h-4 w-4 opacity-85" aria-hidden="true" />
            </>
          )}
        </ActionButton>

        <div
          aria-hidden="true"
          className="hidden h-8 w-px shrink-0 bg-[#DCE8DF] sm:block"
        />

        <p className={`inline-flex items-center gap-2 text-xs leading-snug ${mutedStyle}`}>
          <ShieldCheck
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#0F5132]"
          />
          <span>Your details are used only to reply to your enquiry.</span>
        </p>
      </div>
    </form>
  );
}
