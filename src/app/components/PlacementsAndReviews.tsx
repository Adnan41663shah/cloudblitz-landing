'use client';

import React, { useCallback, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import VideoTestimonialThumbnail from './VideoTestimonialThumbnail';
import YouTubeVideoModal from './YouTubeVideoModal';
import aniruddhaAvatar from '../assets/reviews/Aniruddha-Tiwari-GlobalLogic.webp';
import atharvaReviewAvatar from '../assets/reviews/Atharva-Keskar-Accenture.webp';
import ejazAvatar from '../assets/reviews/Ejaz-Sheikh-Capgemini.webp';
import kiranAvatar from '../assets/reviews/Kiran-Bhoyar-GlobalLogic.webp';
import monikaAvatar from '../assets/reviews/Monika Vyas-DevOps-Engineer-TCS.webp';
import mrunmayeeAvatar from '../assets/reviews/Mrunmayee-Gaikwad-TechM.webp';
import shivReviewAvatar from '../assets/reviews/Shiv -Verma-MNC.webp';
import tanishqReviewAvatar from '../assets/reviews/Tanishq-Vaishnav-Mindtree.webp';

type ReviewGlowColor = 'coral' | 'purple' | 'emerald';

interface Review {
  id: string;
  name: string;
  role: string;
  package: string;
  batch: string;
  text: string;
  image: StaticImageData;
  glowColor: ReviewGlowColor;
}


const reviews: Review[] = [
  {
    id: 'aniruddha-tiwari',
    name: 'Aniruddha Tiwari',
    role: 'Software Engineer at GlobalLogic',
    package: '₹25L',
    batch: '2023 Batch',
    text: 'CloudBlitz helped me transition from a traditional IT role to a cloud specialist. The live labs and mentorship made the difference.',
    image: aniruddhaAvatar,
    glowColor: 'coral',
  },
  {
    id: 'atharva-keskar-review',
    name: 'Atharva Keskar',
    role: 'Software Engineer at Accenture',
    package: '₹7.8L',
    batch: '2023 Batch',
    text: 'The AWS Solutions Architect course was comprehensive and practical. I got my certification within 3 months!',
    image: atharvaReviewAvatar,
    glowColor: 'purple',
  },
  {
    id: 'ejaz-sheikh',
    name: 'Ejaz Sheikh',
    role: 'Software Engineer at Capgemini',
    package: '₹22L',
    batch: '2023 Batch',
    text: 'Excellent training methodology and support. The instructors are industry experts who know their stuff.',
    image: ejazAvatar,
    glowColor: 'emerald',
  },
  {
    id: 'kiran-bhoyar',
    name: 'Kiran Bhoyar',
    role: 'Software Engineer at GlobalLogic',
    package: '₹9.1L',
    batch: '2023 Batch',
    text: 'The AI integration in cloud computing opened new opportunities. I\'m now leading SRE initiatives.',
    image: kiranAvatar,
    glowColor: 'coral',
  },
  {
    id: 'monika-vyas',
    name: 'Monika Vyas',
    role: 'DevOps Engineer at TCS',
    package: '₹8.8L',
    batch: '2023 Batch',
    text: 'CloudBlitz\'s practical approach helped me understand real-world scenarios and land a strong DevOps role.',
    image: monikaAvatar,
    glowColor: 'purple',
  },
  {
    id: 'mrunmayee-gaikwad',
    name: 'Mrunmayee Gaikwad',
    role: 'Software Engineer at Tech Mahindra',
    package: '₹10.2L',
    batch: '2023 Batch',
    text: 'The multi-cloud approach and AI integration gave me a competitive edge in the market.',
    image: mrunmayeeAvatar,
    glowColor: 'emerald',
  },
  {
    id: 'shiv-verma-review',
    name: 'Shiv Verma',
    role: 'Software Engineer at MNC',
    package: '₹9.5L',
    batch: '2023 Batch',
    text: 'From zero knowledge to leading DevOps teams. CloudBlitz made it possible with hands-on projects and mocks.',
    image: shivReviewAvatar,
    glowColor: 'coral',
  },
  {
    id: 'tanishq-vaishnav-review',
    name: 'Tanishq Vaishnav',
    role: 'Software Engineer at Mindtree',
    package: '₹18L',
    batch: '2023 Batch',
    text: 'The security focus in cloud computing was excellent. I\'m now specializing in cloud security.',
    image: tanishqReviewAvatar,
    glowColor: 'purple',
  },
];

const PACKAGE_VALUE_CLASS: Record<ReviewGlowColor, string> = {
  coral: 'text-coral',
  purple: 'text-purple',
  emerald: 'text-emerald-600',
};

interface VideoTestimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  package: string;
  /** YouTube watch, Shorts, or youtu.be link — thumbnail is derived automatically */
  youtubeUrl: string;
}

const videoTestimonials: VideoTestimonial[] = [
  {
    id: 'vt-1',
    name: 'Aditya Kadu',
    location: 'Pune, Maharashtra',
    role: 'Associate Product Engineer',
    package: '18 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/Aa69-dE9Qz4',
  },
  {
    id: 'vt-2',
    name: 'Samiksha Meshram',
    location: 'Nagpur, Maharashtra',
    role: 'SRE Engineer',
    package: '11 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/on4_Rp3KJ_g',
  },
  {
    id: 'vt-3',
    name: 'Atharva Keskar',
    location: 'Mumbai, Maharashtra',
    role: 'Associate DevOps Engineer',
    package: '9.5 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/N0ig6w-QG_k',
  },
  {
    id: 'vt-4',
    name: 'Tanishq Vaishnav',
    location: 'Indore, Madhya Pradesh',
    role: 'Senior DevOps Engineer',
    package: '11 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/EngW7tLk6R8',
  },
  {
    id: 'vt-5',
    name: 'Apurva Donge',
    location: 'Hyderabad, Telangana',
    role: 'Senior Software Engineer',
    package: '11 LPA',
    youtubeUrl: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
  },
  {
    id: 'vt-6',
    name: 'Siddharth Mulay',
    location: 'Bengaluru, Karnataka',
    role: 'DevOps Engineer',
    package: '13 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/jNQXAC9IVRw',
  },
  {
    id: 'vt-7',
    name: 'Simran Dhoke',
    location: 'Ahmedabad, Gujarat',
    role: 'Senior Azure Consultant',
    package: '9 LPA',
    youtubeUrl: 'https://youtu.be/aqz-KE-bpKQ',
  },
  {
    id: 'vt-8',
    name: 'Shiv Verma',
    location: 'Delhi NCR, India',
    role: 'Software Engineer',
    package: '9 LPA',
    youtubeUrl: 'https://www.youtube.com/shorts/LXb3EKWsInQ',
  },
];

function AlumniReviewCard({ review }: { review: Review }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border-light bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/20 hover:shadow-lg sm:rounded-3xl sm:p-5">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-coral/20 via-purple/15 to-transparent opacity-80 blur-2xl transition-opacity group-hover:opacity-100"
        aria-hidden
      />

      <header className="relative flex items-start gap-3">
        <div className="relative shrink-0">
          <Image
            src={review.image}
            alt={review.name}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-slate-100"
          />
          <span
            className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
            aria-hidden
          />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="truncate text-sm font-bold leading-tight text-text-dark">{review.name}</p>
          <p className="mt-0.5 truncate text-[11px] font-medium text-text-muted">{review.role}</p>
        </div>
      </header>

      <div className="relative mt-2.5 flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20" aria-hidden>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <blockquote className="relative mt-3 line-clamp-4 text-xs italic leading-relaxed text-text-medium sm:text-[13px]">
        &ldquo;{review.text}&rdquo;
      </blockquote>

      <footer className="relative mt-4 flex items-center justify-between gap-2 border-t border-border-light pt-3 text-[11px]">
        <p className="font-semibold text-text-dark">
          Package:{' '}
          <span className={`font-bold ${PACKAGE_VALUE_CLASS[review.glowColor]}`}>{review.package}</span>
        </p>
        <p className="shrink-0 font-medium text-text-muted">{review.batch}</p>
      </footer>
    </article>
  );
}

function WrittenReviewsRow() {
  return (
    <div className="mt-14 sm:mt-16">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-normal text-purple">
            Written Reviews
          </span>
          <h3 className="mt-1.5 text-xl font-bold tracking-normal text-text-dark sm:text-2xl">
            What our alumni say about <span className="text-gradient">CloudBlitz</span>
          </h3>
        </div>
        <p className="text-xs font-medium text-text-muted sm:max-w-xs sm:text-right">
          Real feedback from graduates who turned training into high-growth tech careers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {reviews.map((review) => (
          <AlumniReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}

function VideoTestimonialCard({
  video,
  onPlay,
}: {
  video: VideoTestimonial;
  onPlay: (video: VideoTestimonial) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="video-testimonial-card group/card shrink-0 rounded-2xl border border-border-light bg-white text-left shadow-md transition-all duration-300 pointer-fine:hover:-translate-y-1 pointer-fine:hover:border-coral/30 pointer-fine:hover:shadow-xl sm:rounded-3xl touch-manipulation cursor-pointer"
      aria-label={`Play ${video.name}'s success story`}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[inherit] bg-slate-200 sm:aspect-[3/4]">
        <VideoTestimonialThumbnail
          youtubeUrl={video.youtubeUrl}
          alt={`${video.name} video testimonial`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/10 transition-opacity duration-300 group-hover/card:from-slate-950/90" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-coral shadow-lg ring-4 ring-white/30 transition-all duration-300 group-hover/card:scale-110 sm:h-12 sm:w-12">
            <svg className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>

        <span className="absolute right-2.5 top-2.5 rounded-lg bg-black/55 px-2 py-1 text-[10px] font-bold uppercase tracking-normal text-white backdrop-blur-sm sm:right-3 sm:top-3">
          {video.package}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <p className="text-sm font-bold leading-tight text-white sm:text-base">{video.name}</p>
          <p className="mt-0.5 text-[11px] font-medium text-white/85 sm:text-xs">{video.role}</p>
          <p className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-white/75 sm:text-[11px]">
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {video.location}
          </p>
        </div>
      </div>
    </button>
  );
}

function VideoTestimonialsRow() {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  const openVideo = useCallback((video: VideoTestimonial) => {
    setActiveVideo(video);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <div className="mt-14 sm:mt-16">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-normal text-coral">
            Video Stories
          </span>
          <h3 className="mt-1.5 text-xl font-bold tracking-normal text-text-dark sm:text-2xl">
            Watch graduates share their journey
          </h3>
        </div>
        <p className="text-xs font-medium text-text-muted sm:text-right">
          Real stories of career growth powered by CloudBlitz&apos;s live labs and expert guidance.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-bg-main to-transparent sm:w-12 md:w-16"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-bg-main to-transparent sm:w-12 md:w-16"
          aria-hidden
        />

        <div className="animate-scroll-left-video pause-scroll-on-hover flex w-max items-stretch gap-3 py-2 sm:gap-4 lg:gap-5">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className={`flex items-stretch gap-3 sm:gap-4 lg:gap-5${loop === 1 ? ' pointer-events-none select-none' : ''}`}
              aria-hidden={loop === 1 ? true : undefined}
            >
              {videoTestimonials.map((video) => (
                <VideoTestimonialCard
                  key={`${loop}-${video.id}`}
                  video={video}
                  onPlay={openVideo}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <YouTubeVideoModal
        isOpen={activeVideo !== null}
        onClose={closeVideo}
        youtubeUrl={activeVideo?.youtubeUrl ?? null}
        title={activeVideo ? `${activeVideo.name} — ${activeVideo.role}` : 'Video testimonial'}
        subtitle={activeVideo?.location}
      />
    </div>
  );
}

export default function PlacementsAndReviews() {
  return (

    <section id="placements" className="section-container py-20 border-t border-border-light relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-coral/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Alumni testimonials & video stories */}
      <div>

      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-[10px] font-extrabold uppercase text-purple tracking-normal bg-purple/10 px-3.5 py-1.5 rounded-full">
            Alumni Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark tracking-normal">
            Hear from our <span className="text-gradient">Successful Graduates</span>
          </h2>
        </div>
        
        {/* Video testimonials — horizontal scroll (2 visible mobile, 4 desktop) */}
        <VideoTestimonialsRow />

        <WrittenReviewsRow />
      </div>

    </section>
  );
}
