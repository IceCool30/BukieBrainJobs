'use client';

import React, { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  Info,
  MapPin,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import {
  AnimatedShieldCheck,
  AnimatedTick,
  AnimatedUserCheck,
} from './ui/AnimatedIcons';
import {
  getPrototypeSubmissionOutcome,
  validateBookingDraft,
} from '@bukiebrainjobs/validation';
import { NIGERIAN_LOCATIONS } from '../lib/mock/homepage-data';
import {
  DATE_OPTIONS,
  TIME_OPTIONS,
  DateOption,
  TimeOption,
  PaymentPreference,
  buildBookingReturnUrl,
  resolveBookingContext,
} from '../lib/booking';
import {
  getPreservedBookingDraft,
  savePreservedBookingDraft,
  clearPreservedBookingDraft,
  getMockAuthenticatedUser,
  PreservedBookingDraft,
  AuthUser,
} from '../lib/auth';
import { getCustomerActivityRepository } from '../lib/jobs';
import { CustomerJobCreationInput } from '@bukiebrainjobs/types';
import { parseNairaToKobo } from '@bukiebrainjobs/utils';

type SubmitStatus = 'idle' | 'pending' | 'error' | 'success';

interface BookingFormData {
  city: string;
  streetAddress: string;
  landmark: string;
  dateOption: DateOption;
  customDate: string;
  arrivalWindow: TimeOption;
  jobDetails: string;
  paymentPreference: PaymentPreference;
}

function BookingHeader({ returnUrl }: { returnUrl: string }) {
  return (
    <header className="border-b border-[var(--lead)] bg-[var(--card-bg)]">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={returnUrl}
          className="motion-press inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--lead)] bg-[var(--card-bg)] px-4 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--card-hover)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--amber)]"
        >
          <ArrowLeft className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
          Back to services
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-display text-base font-extrabold tracking-tight text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] rounded-lg"
          >
            <Image
              src="/images/logo-icon.png"
              alt="BukieBrainJobs"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}

function FieldError({ id, message }: { id: string; message?: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-semibold text-[var(--danger)]" role="alert">
      {message}
    </p>
  );
}

export default function BookingScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const context = useMemo(() => resolveBookingContext(searchParams), [searchParams]);
  const isContinuation = searchParams.get('bookingContinuation') === '1';
  const [restoredBanner, setRestoredBanner] = useState(false);

  const activeLocations = useMemo(
    () => NIGERIAN_LOCATIONS.filter((loc) => loc.status === 'active'),
    [],
  );

  const [formData, setFormData] = useState<BookingFormData>(() => ({
    city: context.city || '',
    streetAddress: '',
    landmark: '',
    dateOption: 'Tomorrow',
    customDate: '',
    arrivalWindow: TIME_OPTIONS[0],
    jobDetails: context.note || '',
    paymentPreference: 'card',
  }));

  useEffect(() => {
    const draft = getPreservedBookingDraft();
    if (draft) {
      setFormData((prev) => ({
        city: draft.city || prev.city,
        streetAddress: draft.streetAddress || prev.streetAddress,
        landmark: draft.landmark || prev.landmark,
        dateOption: (draft.date as DateOption) || prev.dateOption,
        customDate:
          draft.date && /^\d{4}-\d{2}-\d{2}$/.test(draft.date)
            ? draft.date
            : prev.customDate,
        arrivalWindow: (draft.arrivalWindow as TimeOption) || prev.arrivalWindow,
        jobDetails: draft.jobDescription || prev.jobDetails,
        paymentPreference:
          (draft.paymentPreference as PaymentPreference) || prev.paymentPreference,
      }));
      if (isContinuation) {
        setRestoredBanner(true);
      }
    }
  }, [isContinuation]);

  const handleSaveAndSignIn = () => {
    const effectiveDate =
      formData.dateOption === 'Specific Date'
        ? formData.customDate
        : formData.dateOption;

    const draftToSave: PreservedBookingDraft = {
      service: context.service?.title || context.rawService,
      priceContext: context.price,
      city: formData.city || context.city,
      worker: context.worker,
      streetAddress: formData.streetAddress,
      landmark: formData.landmark,
      date: effectiveDate,
      arrivalWindow: formData.arrivalWindow,
      jobDescription: formData.jobDetails,
      paymentPreference: formData.paymentPreference,
    };

    savePreservedBookingDraft(draftToSave);
    router.push('/login?returnUrl=/book&handoff=1');
  };

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submittedReference, setSubmittedReference] = useState<string>('');
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const user = getMockAuthenticatedUser();
    setAuthenticatedUser(user);
  }, []);

  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const isPending = status === 'pending';

  const returnUrl = useMemo(
    () => buildBookingReturnUrl({ service: context.service, city: context.city }),
    [context.service, context.city],
  );

  const todayStr = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }, []);

  const selectedDateLabel = useMemo(() => {
    if (formData.dateOption === 'Specific Date') {
      return formData.customDate || 'Specific date unselected';
    }
    return formData.dateOption;
  }, [formData.dateOption, formData.customDate]);

  useEffect(() => {
    if (status === 'success') {
      confirmationRef.current?.focus();
    }
  }, [status]);

  const updateField = <K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field] && !prev.address && !prev.notes) return prev;
      const next = { ...prev };
      delete next[field];
      if (field === 'streetAddress') delete next.address;
      if (field === 'jobDetails') delete next.notes;
      return next;
    });
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const executeSubmission = () => {
    setStatus('pending');
    const isMockError = context.mockError || searchParams.get('mockError') === '1';
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    const outcome = getPrototypeSubmissionOutcome({
      mockError: isMockError,
      online: isOnline,
    });

    window.setTimeout(() => {
      if (outcome === 'success') {
        const repo = getCustomerActivityRepository();
        const budgetKobo = parseNairaToKobo(context.price);

        const scheduledDate =
          formData.dateOption === 'Specific Date' && formData.customDate
            ? `${formData.customDate}T09:00:00Z`
            : formData.dateOption === 'Today'
              ? `${todayStr}T12:00:00Z`
              : new Date(Date.now() + 86400000).toISOString();

        const serviceTitle = context.service?.title || 'Service';
        const baseDescription = formData.jobDetails || `Direct booking request for ${serviceTitle}`;
        const descriptionWithWorker = context.worker
          ? `${baseDescription}\nPreferred BrainWorker: ${context.worker}`
          : baseDescription;

        const creationInput: CustomerJobCreationInput = {
          title: `${serviceTitle} Booking`,
          description: descriptionWithWorker,
          jobType: 'TASK',
          address: formData.streetAddress || '',
          city: formData.city || '',
          landmark: formData.landmark || undefined,
          scheduledStartAt: scheduledDate,
          customerBudgetKobo: budgetKobo > 0 ? budgetKobo : undefined,
          selectedSkillIds: [],
        };

        repo
          .createJob(authenticatedUser?.id || 'usr-customer-default', creationInput)
          .then((activity) => {
            setSubmittedReference(activity.referenceCode || activity.id);
            clearPreservedBookingDraft();
            setStatus('success');
          })
          .catch(() => {
            setStatus('error');
          });
      } else {
        setStatus('error');
      }
    }, 450);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const effectiveDate =
      formData.dateOption === 'Specific Date'
        ? formData.customDate
        : formData.dateOption;

    const validationErrors = validateBookingDraft({
      streetAddress: formData.streetAddress,
      city: formData.city,
      jobDescription: formData.jobDetails,
      date: effectiveDate,
      arrivalWindow: formData.arrivalWindow,
      paymentPreference: formData.paymentPreference,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Accessible focus to first invalid element
      const firstKey = Object.keys(validationErrors)[0];
      const targetId =
        firstKey === 'streetAddress' || firstKey === 'address'
          ? 'booking-address'
          : firstKey === 'city'
            ? 'booking-city'
            : firstKey === 'jobDescription' || firstKey === 'notes'
              ? 'booking-job-details'
              : firstKey === 'date'
                ? formData.dateOption === 'Specific Date'
                  ? 'booking-specific-date'
                  : 'booking-date-today'
                : undefined;

      if (targetId) {
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.focus();
        });
      }
      return;
    }

    executeSubmission();
  };

  // Safe Recovery Screen for Missing Service Context
  if (context.serviceStatus === 'missing') {
    return (
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] transition-colors duration-200">
        <BookingHeader returnUrl="/services" />
        <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
          <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-6 text-center shadow-xs sm:p-8">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--lead)] bg-[var(--tag-bg)] text-[var(--text-muted)]">
              <HelpCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-main)]">
              No service selected
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
              Please choose a service from our directory to prepare your booking request.
            </p>
            <div className="mt-6">
              <Link
                href="/services"
                className="outlier-pill-button rounded-full inline-flex min-h-12 items-center justify-center bg-[var(--amber)] px-6 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                Browse services
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  // Safe Recovery Screen for Invalid / Unrecognized Service Context
  if (context.serviceStatus === 'invalid') {
    return (
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] transition-colors duration-200">
        <BookingHeader returnUrl="/services" />
        <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
          <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-6 text-center shadow-xs sm:p-8">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--lead)] bg-[var(--tag-bg)] text-[var(--text-muted)]">
              <Info className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-main)]">
              Service not found
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
              The service &ldquo;{context.rawService}&rdquo; was not recognized in our active catalog.
              Please select a verified service from our directory to continue.
            </p>
            <div className="mt-6">
              <Link
                href="/services"
                className="outlier-pill-button rounded-full inline-flex min-h-12 items-center justify-center bg-[var(--amber)] px-6 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                Browse services
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  const service = context.service!;

  // Confirmation View
  if (status === 'success') {
    return (
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] transition-colors duration-200">
        <BookingHeader returnUrl={returnUrl} />
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-6 shadow-xs sm:p-8">
            <div className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] text-[var(--brand-green)]">
                <AnimatedTick className="h-8 w-8" aria-hidden="true" />
              </span>
              <h1
                ref={confirmationRef}
                tabIndex={-1}
                className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-3xl focus:outline-none"
              >
                Service request prepared
              </h1>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                This is a mock preparation step. No payment was taken and no BrainWorker has been dispatched.
              </p>

              {/* Reference Badge */}
              {submittedReference && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--tag-border)] bg-[var(--tag-bg)] px-4 py-1.5 font-mono text-xs font-bold text-[var(--text-main)]">
                  <span>Reference:</span>
                  <span className="text-[var(--brand-green)]">{submittedReference}</span>
                </div>
              )}
            </div>

            {/* Request Summary */}
            <div className="relative overflow-hidden mt-8 rounded-2xl border border-[var(--lead)] bg-[var(--tag-bg)] p-5">
              {/* Trademark Security Watermark */}
              <div
                className="pointer-events-none absolute -right-6 -bottom-8 opacity-[0.04] select-none"
                aria-hidden="true"
              >
                <Image
                  src="/images/logo-watermark.png"
                  alt=""
                  width={220}
                  height={220}
                  className="object-contain"
                />
              </div>

              <h2 className="relative z-10 font-mono text-xs font-bold uppercase tracking-wider text-[var(--brand-green)]">
                Prepared Request Summary
              </h2>
              <dl className="mt-4 divide-y divide-[var(--lead)] text-sm">
                {submittedReference && (
                  <div className="flex justify-between py-2.5">
                    <dt className="text-[var(--text-muted)]">Reference</dt>
                    <dd className="font-mono font-bold text-[var(--brand-green)]">{submittedReference}</dd>
                  </div>
                )}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Service</dt>
                  <dd className="font-bold text-[var(--text-main)]">{service.title}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Starting price</dt>
                  <dd className="font-mono font-bold text-[var(--brand-green)]">{context.price}</dd>
                </div>
                {context.worker && (
                  <div className="flex justify-between py-2.5">
                    <dt className="text-[var(--text-muted)]">Preferred BrainWorker</dt>
                    <dd className="font-semibold text-[var(--text-main)]">{context.worker}</dd>
                  </div>
                )}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">City</dt>
                  <dd className="font-medium text-[var(--text-main)]">{formData.city}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Street address</dt>
                  <dd className="max-w-[60%] text-right font-medium text-[var(--text-main)]">
                    {formData.streetAddress}
                  </dd>
                </div>
                {formData.landmark && (
                  <div className="flex justify-between py-2.5">
                    <dt className="text-[var(--text-muted)]">Landmark</dt>
                    <dd className="max-w-[60%] text-right font-medium text-[var(--text-main)]">
                      {formData.landmark}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Preferred date</dt>
                  <dd className="font-medium text-[var(--text-main)]">{selectedDateLabel}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Arrival window</dt>
                  <dd className="font-medium text-[var(--text-main)]">{formData.arrivalWindow}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--text-muted)]">Payment preference</dt>
                  <dd className="font-semibold capitalize text-[var(--text-main)]">
                    {formData.paymentPreference === 'card'
                      ? 'Card'
                      : formData.paymentPreference === 'transfer'
                        ? 'Bank Transfer'
                        : 'USSD'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href={
                  submittedReference
                    ? `/dashboard?jobCreated=${encodeURIComponent(submittedReference)}&jobTitle=${encodeURIComponent(service.title)}`
                    : '/dashboard'
                }
                className="outlier-pill-button rounded-full inline-flex min-h-12 items-center justify-center bg-[var(--amber)] px-6 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                View on Dashboard
              </Link>
              {submittedReference && (
                <Link
                  href={`/jobs?id=${encodeURIComponent(submittedReference)}`}
                  className="rounded-lg inline-flex min-h-12 items-center justify-center border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                >
                  View Request Details
                </Link>
              )}
              <Link
                href={returnUrl}
                className="rounded-lg inline-flex min-h-12 items-center justify-center border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-muted)] transition-colors hover:bg-[var(--card-hover)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                Return to services
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  // Normal Form Screen
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] transition-colors duration-200">
      <BookingHeader returnUrl={returnUrl} />

      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Page Title */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-green)]">
            Step 3 of 4: Request Preparation
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">
            Prepare your service request
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)] sm:text-base">
            Review the service details, provide your location, and set your schedule preferences before submitting your request.
          </p>
        </div>

        {/* Restored Booking Details Banner */}
        {restoredBanner && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] p-4 text-sm leading-5 text-[var(--text-main)] shadow-xs"
          >
            <AnimatedTick className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-green)]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[var(--text-main)]">Your booking details have been restored</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                All your location, scheduling, and job details have been retained from your account login. You can now finalize your request below.
              </p>
            </div>
          </div>
        )}

        {/* Global Submission Error Alert */}
        {status === 'error' && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--danger-border)] bg-[var(--danger-dim)] p-4 text-sm leading-5 text-[var(--danger)] shadow-xs"
          >
            <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-[var(--danger)]" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-bold">We could not submit your booking request.</p>
              <p className="mt-1 text-xs text-[var(--danger)]">
                Check your connection or try again. All your entered information has been preserved.
              </p>
            </div>
            <button
              type="button"
              onClick={executeSubmission}
              className="motion-press inline-flex min-h-10 items-center rounded-md bg-[var(--danger)] px-4 text-xs font-bold text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Try again
            </button>
          </div>
        )}

        {/* Inactive or Invalid City Notice */}
        {(context.cityStatus === 'invalid' || context.cityStatus === 'inactive') && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--amber)]/30 bg-[var(--amber-dim)] p-4 text-sm leading-5 text-[var(--text-main)] shadow-xs"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--amber)]" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[var(--text-main)]">
              <strong>Location unavailable:</strong> &ldquo;{context.requestedCity}&rdquo; is currently not available for bookings.
              Please select an active Nigerian location from the city options below.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Left Form Column */}
            <div className="space-y-6">
              {/* Service Context Card */}
              <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full border border-[var(--tag-border)] bg-[var(--tag-bg)] px-3 py-1 font-mono text-xs font-bold text-[var(--text-main)]">
                      {service.group}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
                      {service.description}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--lead)] bg-[var(--tag-bg)] p-3 text-right">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Starting from</p>
                    <p className="font-mono text-lg font-bold text-[var(--brand-green)] sm:text-xl">
                      {context.price}
                    </p>
                  </div>
                </div>

                {context.worker && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] p-3 text-xs text-[var(--text-main)]">
                    <AnimatedUserCheck className="h-4 w-4 shrink-0 text-[var(--brand-green)]" aria-hidden="true" />
                    <div>
                      <span className="font-bold">Preferred BrainWorker: </span>
                      {context.worker}
                      <span className="block text-[11px] text-[var(--text-muted)]">
                        (Subject to availability; not an automatic assignment)
                      </span>
                    </div>
                  </div>
                )}

                <p className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <AnimatedShieldCheck className="h-4 w-4 shrink-0 text-[var(--brand-green)]" aria-hidden="true" />
                  Starting price only. Final pricing is confirmed with your BrainWorker before work begins.
                </p>
              </section>

              {/* Location Section */}
              <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-[var(--text-main)]">
                  <MapPin className="h-5 w-5 text-[var(--brand-green)]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">Where is the job?</h2>
                </div>

                <div className="mt-5 space-y-4">
                  {/* City Select */}
                  <div>
                    <label
                      htmlFor="booking-city"
                      className="block font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase"
                    >
                      City <span className="text-[var(--danger)]">*</span>
                    </label>
                    <select
                      id="booking-city"
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? 'booking-city-error' : undefined}
                      className="mt-1.5 h-12 w-full rounded-lg border border-[var(--lead)] bg-[var(--tag-bg)] px-3 text-sm text-[var(--text-main)] outline-none transition-colors focus:border-[var(--amber)] focus:bg-[var(--card-bg)] focus:ring-1 focus:ring-[var(--amber)] aria-[invalid=true]:border-red-500"
                    >
                      <option value="">Select an active city</option>
                      {activeLocations.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name} ({loc.state})
                        </option>
                      ))}
                    </select>
                    <FieldError id="booking-city-error" message={errors.city} />
                  </div>

                  {/* Street Address */}
                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase"
                    >
                      Street address and house number <span className="text-[var(--danger)]">*</span>
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={formData.streetAddress}
                      onChange={(e) => updateField('streetAddress', e.target.value)}
                      aria-invalid={Boolean(errors.streetAddress || errors.address)}
                      aria-describedby={
                        errors.streetAddress || errors.address
                          ? 'booking-address-error'
                          : undefined
                      }
                      placeholder="e.g. 14 Admiralty Way, Lekki Phase 1"
                      className="mt-1.5 h-12 w-full rounded-lg border border-[var(--lead)] bg-[var(--tag-bg)] px-3 text-sm text-[var(--text-main)] outline-none transition-colors focus:border-[var(--amber)] focus:bg-[var(--card-bg)] focus:ring-1 focus:ring-[var(--amber)] aria-[invalid=true]:border-red-500"
                    />
                    <FieldError
                      id="booking-address-error"
                      message={errors.streetAddress || errors.address}
                    />
                  </div>

                  {/* Landmark */}
                  <div>
                    <label
                      htmlFor="booking-landmark"
                      className="block font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase"
                    >
                      Closest landmark or estate gate
                    </label>
                    <input
                      id="booking-landmark"
                      type="text"
                      value={formData.landmark}
                      onChange={(e) => updateField('landmark', e.target.value)}
                      placeholder="e.g. Opposite Ebeano Supermarket, Gate 2"
                      className="mt-1.5 h-12 w-full rounded-lg border border-[var(--lead)] bg-[var(--tag-bg)] px-3 text-sm text-[var(--text-main)] outline-none transition-colors focus:border-[var(--amber)] focus:bg-[var(--card-bg)] focus:ring-1 focus:ring-[var(--amber)]"
                    />
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Your landmark or estate gate helps the BrainWorker find the location easily.
                    </p>
                  </div>
                </div>
              </section>

              {/* Schedule Section */}
              <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-[var(--text-main)]">
                  <Calendar className="h-5 w-5 text-[var(--brand-green)]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">When do you need it?</h2>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase">
                    Preferred service date <span className="text-[var(--danger)]">*</span>
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DATE_OPTIONS.map((option) => {
                      const active = formData.dateOption === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          id={`booking-date-${option.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => updateField('dateOption', option)}
                          aria-pressed={active}
                          className={`motion-press min-h-12 rounded-md border px-3 text-center text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] ${
                            active
                              ? 'border-[var(--amber)] bg-[var(--amber)] text-[var(--brand-navy)] shadow-xs'
                              : 'border-[var(--lead)] bg-[var(--tag-bg)] text-[var(--text-muted)] hover:border-[var(--rule)] hover:text-[var(--text-main)]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {formData.dateOption === 'Specific Date' && (
                    <div className="mt-3">
                      <label
                        htmlFor="booking-specific-date"
                        className="block text-xs font-medium text-[var(--text-muted)]"
                      >
                        Choose date
                      </label>
                      <input
                        id="booking-specific-date"
                        type="date"
                        min={todayStr}
                        value={formData.customDate}
                        onChange={(e) => updateField('customDate', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className="mt-1 h-12 w-full max-w-xs rounded-lg border border-[var(--lead)] bg-[var(--tag-bg)] px-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--amber)] focus:bg-[var(--card-bg)] focus:ring-1 focus:ring-[var(--amber)] aria-[invalid=true]:border-red-500"
                      />
                    </div>
                  )}
                  <FieldError id="booking-date-error" message={errors.date} />
                </div>

                {/* Arrival Window Selection */}
                <div className="mt-6">
                  <p className="font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase">
                    Arrival window <span className="text-[var(--danger)]">*</span>
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {TIME_OPTIONS.map((time) => {
                      const active = formData.arrivalWindow === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => updateField('arrivalWindow', time)}
                          aria-pressed={active}
                          className={`motion-press flex min-h-12 items-center justify-start gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] ${
                            active
                              ? 'border-[var(--brand-green)] bg-[var(--brand-green-dim)] text-[var(--text-main)] ring-1 ring-[var(--brand-green)]'
                              : 'border-[var(--lead)] bg-[var(--tag-bg)] text-[var(--text-muted)] hover:border-[var(--rule)] hover:text-[var(--text-main)]'
                          }`}
                        >
                          <Clock className={`h-4 w-4 shrink-0 ${active ? 'text-[var(--brand-green)]' : 'text-[var(--text-muted)]'}`} aria-hidden="true" />
                          <span>{time}</span>
                        </button>
                      );
                    })}
                  </div>
                  <FieldError id="booking-time-error" message={errors.arrivalWindow} />
                </div>
              </section>

              {/* Job Details Section */}
              <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-[var(--text-main)]">
                  <FileText className="h-5 w-5 text-[var(--brand-green)]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">Job details</h2>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="booking-job-details"
                    className="block font-mono text-[11px] font-bold tracking-wide text-[var(--text-muted)] uppercase"
                  >
                    Job details <span className="text-[var(--danger)]">*</span>
                  </label>
                  <textarea
                    id="booking-job-details"
                    rows={4}
                    value={formData.jobDetails}
                    onChange={(e) => updateField('jobDetails', e.target.value)}
                    aria-invalid={Boolean(errors.jobDetails || errors.notes)}
                    aria-describedby={
                      errors.jobDetails || errors.notes
                        ? 'booking-job-details-error'
                        : undefined
                    }
                    placeholder="Tell the BrainWorker what you need help with. Describe the issue, brand/model, or requirements."
                    className="mt-1.5 w-full rounded-lg border border-[var(--lead)] bg-[var(--tag-bg)] p-3 text-sm text-[var(--text-main)] outline-none transition-colors focus:border-[var(--amber)] focus:bg-[var(--card-bg)] focus:ring-1 focus:ring-[var(--amber)] aria-[invalid=true]:border-red-500"
                  />
                  <FieldError
                    id="booking-job-details-error"
                    message={errors.jobDescription || errors.jobDetails || errors.notes}
                  />
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    A clear description helps the BrainWorker prepare tools and provide accurate estimates.
                  </p>
                </div>
              </section>

              {/* Payment Preference Section */}
              <section className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-[var(--text-main)]">
                  <CreditCard className="h-5 w-5 text-[var(--brand-green)]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">Payment preference</h2>
                </div>

                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  This is a payment preference for the later payment step. No payment is taken here.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment preference">
                  {[
                    { id: 'card', label: 'Card', icon: CreditCard, desc: 'Debit / Credit card' },
                    { id: 'transfer', label: 'Bank Transfer', icon: Building2, desc: 'Direct bank transfer' },
                    { id: 'ussd', label: 'USSD', icon: Smartphone, desc: 'Mobile bank code' },
                  ].map((method) => {
                    const active = formData.paymentPreference === method.id;
                    const Icon = method.icon;
                    return (
                      <label
                        key={method.id}
                        className={`motion-press flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                          active
                            ? 'border-[var(--brand-green)] bg-[var(--brand-green-dim)] ring-1 ring-[var(--brand-green)]'
                            : 'border-[var(--lead)] bg-[var(--tag-bg)] hover:border-[var(--rule)]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentPreference"
                          value={method.id}
                          checked={active}
                          onChange={() => updateField('paymentPreference', method.id as PaymentPreference)}
                          className="mt-0.5 h-4 w-4 text-[var(--brand-green)] focus:ring-[var(--brand-green)]"
                        />
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" aria-hidden="true" />
                        <div>
                          <p className="text-xs font-bold text-[var(--text-main)]">{method.label}</p>
                          <p className="text-[11px] text-[var(--text-muted)]">{method.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {/* BukieGuarantee Payment Protection Assurance */}
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] p-3 text-xs text-[var(--brand-green)]">
                  <AnimatedShieldCheck className="h-4 w-4 shrink-0 text-[var(--brand-green)] mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold">BukieGuarantee Payment Protection:</span>
                    <span className="ml-1 text-[var(--text-muted)]">Your funds stay secure and are only released after you confirm the work is completed satisfactorily.</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Summary & Submit Column */}
            <div className="space-y-6">
              <aside className="bbj-card-interactive relative overflow-hidden h-fit rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6 lg:sticky lg:top-6">
                {/* Security Watermark */}
                <div
                  className="pointer-events-none absolute -right-6 -bottom-8 opacity-[0.03] select-none"
                  aria-hidden="true"
                >
                  <Image
                    src="/images/logo-watermark.png"
                    alt=""
                    width={200}
                    height={200}
                    className="object-contain"
                  />
                </div>

                <div className="relative z-10">
                  <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
                    Review your request
                  </h2>

                <div className="mt-4 space-y-3 rounded-xl border border-[var(--lead)] bg-[var(--tag-bg)] p-4 text-xs sm:text-sm">
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Service</span>
                    <span className="font-bold text-[var(--text-main)]">{service.title}</span>
                  </div>

                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Starting price</span>
                    <span className="font-mono font-bold text-[var(--brand-green)]">{context.price}</span>
                  </div>

                  {context.worker && (
                    <div className="flex justify-between border-t border-[var(--lead)] pt-2 text-[var(--text-muted)]">
                      <span>Preferred worker</span>
                      <span className="font-semibold text-[var(--text-main)]">{context.worker}</span>
                    </div>
                  )}

                  <div className="flex justify-between border-t border-[var(--lead)] pt-2 text-[var(--text-muted)]">
                    <span>Location</span>
                    <span className="font-semibold text-[var(--text-main)]">
                      {formData.city || 'Not set'}
                    </span>
                  </div>

                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Schedule</span>
                    <span className="font-semibold text-[var(--text-main)]">{selectedDateLabel}</span>
                  </div>

                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Payment preference</span>
                    <span className="font-semibold capitalize text-[var(--text-main)]">
                      {formData.paymentPreference}
                    </span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] p-3 text-xs leading-relaxed text-[var(--text-main)]">
                  <p className="font-bold">No commitment or payment required</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Submitting this intake form sends your job details for BrainWorker preparation. You confirm final pricing before any work starts.
                  </p>
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={isPending}
                  className="outlier-pill-button rounded-full mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[var(--amber)] px-5 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] disabled:cursor-wait disabled:opacity-75 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                >
                  {isPending ? 'Submitting request...' : 'Submit service request'}
                </button>

                <button
                  type="button"
                  onClick={handleSaveAndSignIn}
                  className="rounded-lg mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 border border-[var(--lead)] bg-[var(--card-bg)] px-5 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] hover:border-[var(--rule)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]"
                >
                  Save & sign in with account
                </button>

                  <div className="mt-4 text-center">
                    <Link
                      href={returnUrl}
                      className="inline-flex min-h-10 items-center rounded-md border border-[var(--lead)] bg-[var(--card-bg)] px-5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] hover:bg-[var(--card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]"
                    >
                      Return to services
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
