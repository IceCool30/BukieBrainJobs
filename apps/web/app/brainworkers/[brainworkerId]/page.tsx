import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import BrainWorkerProfileBookingContext from '../../../components/BrainWorkerProfileBookingContext';
import { PublicReviewFeed } from '../../../components/review';
import {
  getPublicBrainWorker,
  buildPublicBrainWorkerServicesUrl,
  NIGERIAN_LOCATIONS,
  PUBLIC_BRAINWORKER_IDS,
  resolvePublicBrainWorkerContext,
} from '../../../lib/mock/homepage-data';
import type { Metadata } from 'next';
import styles from './editorial.module.css';

interface PageProps {
  params: Promise<{ brainworkerId: string }>;
  searchParams: Promise<{
    serviceId?: string | string[];
    city?: string | string[];
    service?: string | string[];
    tab?: string | string[];
  }>;
}

export function generateStaticParams() {
  return PUBLIC_BRAINWORKER_IDS.map((brainworkerId) => ({ brainworkerId }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brainworkerId } = await params;
  const profile = getPublicBrainWorker(brainworkerId);
  if (!profile) {
    return {
      title: 'Brainworker profile',
      description:
        'Review the services and reviews of a verified Brainworker on BukieBrainJobs.',
    };
  }
  return {
    title: `${profile.name} profile`,
    description: `Review the services and profile details of ${profile.name}, a verified Brainworker on BukieBrainJobs.`,
  };
}

export default async function PublicBrainWorkerProfilePage({ params, searchParams }: PageProps) {
  const [{ brainworkerId }, query] = await Promise.all([params, searchParams]);
  const profile = getPublicBrainWorker(brainworkerId);
  if (!profile) notFound();

  const context = resolvePublicBrainWorkerContext(query);
  const servicesUrl = buildPublicBrainWorkerServicesUrl(context);
  const activeLocations = NIGERIAN_LOCATIONS.filter((location) => location.status === 'active');

  const rawTab = Array.isArray(query.tab) ? query.tab[0] : query.tab;
  const initialTab = rawTab === 'reviews' ? 'reviews' : 'service';

  return (
    <>
      <Navbar />
      <main className={`${styles.profile} min-h-screen text-[var(--text-main)] pt-[var(--header-height)] transition-colors duration-200`}>
        <section className={`${styles.hero} relative isolate overflow-hidden bg-[var(--strip-bg)] text-white`}>
        <div className={`${styles.heroInner} relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`}>
          <Link
            href={servicesUrl ?? '/#workers'}
            className={`${styles.backLink} motion-press inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--amber)] sm:text-sm`}
          >
            <ArrowLeft className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
            {servicesUrl ? 'Back to services' : 'Back to featured BrainWorkers'}
          </Link>

          <div className={styles.profileCopy}>
            <Image src={profile.avatarUrl} alt={`Portrait of ${profile.name}`} width={242} height={242}
              className={`${styles.portrait} bbj-portrait`} priority />
            <div>
            <h1 className={`${styles.profileName} font-display font-extrabold text-white`}>{profile.name}</h1>
            <p className="mt-4 text-lg font-semibold text-white/85 sm:text-xl">{profile.title}</p>
            <div className={`${styles.profileMeta} flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white`}>
              <span>{profile.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--nav-accent)]" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.content} mx-auto grid max-w-[1280px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10 lg:px-8`}>
        <div className={`${styles.contentColumn} flex flex-col`} id="reviews">
          {/* Surface 3: Public BrainWorker Profile Review Experience (WEB-016) */}
          <PublicReviewFeed
            brainWorkerId={brainworkerId}
            initialTab={initialTab}
            skills={profile.skills}
            serviceCategories={[profile.category]}
          />

          <section className={styles.locationSection}>
            <h2 className={`${styles.sectionTitle} font-display font-bold text-[var(--text-main)]`}>Choose an active city for your job</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">The city you confirm will be carried into booking preparation.</p>
            <div className={`${styles.locationList} flex flex-wrap gap-x-5 gap-y-2`} aria-label="Active cities">
              {activeLocations.map((location) => (
                <span key={location.id} className={`${styles.locationItem} text-xs font-semibold text-[var(--text-main)]`}>{location.name}</span>
              ))}
            </div>
          </section>
        </div>

        <BrainWorkerProfileBookingContext profile={profile} initialContext={context} />
      </section>
    </main>
    <Footer />
    </>
  );
}
