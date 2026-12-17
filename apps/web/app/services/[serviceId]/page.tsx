import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { AnimatedTick } from '../../../components/ui/AnimatedIcons';
import type { Metadata } from 'next';
import {
  getServiceCategory,
  NIGERIAN_LOCATIONS,
  SERVICE_CATEGORIES,
} from '../../../lib/mock/homepage-data';
import styles from './editorial.module.css';

interface PageProps {
  params: Promise<{ serviceId: string }>;
  searchParams: Promise<{
    city?: string | string[];
    returnCategory?: string | string[];
    returnQ?: string | string[];
    category?: string | string[];
    q?: string | string[];
  }>;
}

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map(({ id }) => ({ serviceId: id }));
}

function getSingleQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getCity(value: string | string[] | undefined) {
  if (typeof value !== 'string') return undefined;
  return NIGERIAN_LOCATIONS.find((location) => location.name === value && location.status === 'active')?.name;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { serviceId } = await params;
  const service = getServiceCategory(serviceId);
  if (!service) {
    return {
      title: 'Service details',
      description:
        'Get quotes and bookings for a service provider on BukieBrainJobs.',
    };
  }
  return {
    title: `${service.title} service`,
    description: `Get quotes and bookings for ${service.title} providers on BukieBrainJobs.`,
  };
}

export default async function ServiceDetailPage({ params, searchParams }: PageProps) {
  const [{ serviceId }, query] = await Promise.all([params, searchParams]);
  const service = getServiceCategory(serviceId);

  if (!service) notFound();

  const city = getCity(query.city);
  const returnCategory = getSingleQueryValue(query.returnCategory) || getSingleQueryValue(query.category);
  const returnQ = getSingleQueryValue(query.returnQ) || getSingleQueryValue(query.q);

  const backParams = new URLSearchParams();
  if (returnCategory && returnCategory !== 'All') backParams.set('category', returnCategory);
  if (city) backParams.set('city', city);
  if (returnQ && returnQ.trim()) backParams.set('q', returnQ.trim());
  const backQuery = backParams.toString();
  const backToServicesHref = backQuery ? `/services?${backQuery}` : '/services';

  const booking = new URLSearchParams({ service: service.title, price: service.startingPrice });
  if (city) booking.set('city', city);
  const locations = NIGERIAN_LOCATIONS.filter((location) => location.status === 'active');

  return (
    <>
      <Navbar />
      <main className={`${styles.detail} min-h-screen text-[var(--text-main)] pt-[var(--header-height)] transition-colors duration-200`}>
        <section className={`${styles.hero} relative isolate overflow-hidden bg-[var(--strip-bg)] text-white`}>
        <div className="absolute top-0 right-0 h-[54%] w-full md:h-full md:w-[60%]">
          <Image
            src={service.photoUrl}
            alt={`Service context for ${service.title}`}
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className={`${styles.heroImage} bbj-photo bbj-photo-wide object-cover object-center`}
          />
          <div className={`${styles.heroOverlay} absolute inset-0`} />
        </div>

        <div className={`${styles.heroInner} relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`}>
          <Link
            href={backToServicesHref}
            className={`${styles.backLink} inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[var(--strip-text)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--amber)]`}
          >
            <ArrowLeft className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
            Back to services
          </Link>

          <div className={`${styles.heroCopy} pb-8 sm:pb-12`}>
            <p className="text-sm font-semibold text-[var(--nav-accent)] dark:text-[var(--brand-green)]">{service.group}</p>
            <h1 className={`${styles.heroTitle} mt-3 font-display font-extrabold text-white`}>
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--strip-text)] sm:text-lg">
              {service.description}
            </p>
            <div className={`${styles.priceLine} mt-7 inline-flex`}>
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--strip-text)]">Starting price</span>
                <strong className="mt-1 block font-mono text-2xl font-bold text-white">{service.startingPrice}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.content} mx-auto grid max-w-[1280px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10 lg:px-8`}>
        <div className={`${styles.contentColumn} flex flex-col`}>
          <section className={styles.editorialSection}>
            <h2 className={`${styles.sectionTitle} font-display font-bold text-[var(--text-main)]`}>
              Common jobs to discuss before you book.
            </h2>
            <ul className={`${styles.jobList} grid sm:grid-cols-2`}>
              {service.popularServices.map((job, idx) => (
                <li key={job} className={`${styles.jobItem} flex gap-3 text-sm font-semibold leading-6 text-[var(--text-main)]`}>
                  <AnimatedTick delayMs={idx * 70} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" aria-hidden="true" />
                  {job}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.editorialSection}>
            <div className="flex items-start gap-3">
              <span className={`${styles.locationIcon} flex h-10 w-10 shrink-0 items-center justify-center text-[var(--brand-green)]`}>
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className={`${styles.sectionTitle} font-display font-bold text-[var(--text-main)]`}>Choose the location for your job.</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
                  You can confirm the job location when you continue to booking preparation.
                </p>
              </div>
            </div>
            <div className={`${styles.locationList} flex flex-wrap gap-x-5 gap-y-2`} aria-label="Available locations">
              {locations.map((location) => (
                <span key={location.id} className={`${styles.locationItem} text-xs font-semibold text-[var(--text-main)]`}>
                  {location.name}
                </span>
              ))}
            </div>
          </section>
        </div>

        <aside className={`${styles.bookingAside} h-fit lg:sticky`}>
          <h2 className={`${styles.bookingTitle} font-display font-bold text-[var(--text-main)]`}>Prepare the details for your booking.</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
            Add the job location, timing, and details so you can review what you need before you continue.
          </p>
          <Link
            href={`/book?${booking.toString()}`}
            className={`${styles.bookingButton} outlier-pill-button motion-press mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[var(--amber)] px-5 text-sm font-bold text-[#001A41] transition-colors hover:bg-[var(--amber-hover)] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]`}
          >
            Continue to booking
            <ArrowRight className="h-4 w-4 text-[#001A41]" aria-hidden="true" />
          </Link>
          <Link
            href={backToServicesHref}
            className={`${styles.browseButton} motion-press mt-3 inline-flex min-h-11 w-full items-center justify-center border border-[var(--lead)] bg-[var(--card-bg)] px-5 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] hover:border-[var(--rule)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2`}
          >
            Browse all services
          </Link>
        </aside>
      </section>
    </main>
    <Footer />
    </>
  );
}
