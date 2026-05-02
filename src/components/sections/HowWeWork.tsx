'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/hooks';

const steps = [
  {
    number: '01',
    title: 'In-Depth Consultation',
    description:
      'We begin by understanding your unique logistics needs, supply chain challenges, and business goals through a thorough discovery session.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle
          cx="28"
          cy="28"
          r="26"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle cx="28" cy="28" r="16" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="28" cy="28" r="6" fill="currentColor" opacity="0.3" />
        <circle cx="28" cy="28" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Strategic Work Planning',
    description:
      'Our experts craft a tailored logistics strategy, mapping optimal routes, selecting the right freight modes, and scheduling for maximum efficiency.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <rect x="4" y="4" width="48" height="48" rx="12" stroke="currentColor" strokeWidth="1.5" />
        <rect
          x="12"
          y="12"
          width="32"
          height="32"
          rx="8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <path d="M20 28h16M28 20v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'On-Time Delivery Work',
    description:
      'We execute the plan with precision — real-time tracking, proactive communication, and a relentless focus on delivering your cargo safely and on schedule.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M28 16v12l8 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="28" r="3" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
];

function fade(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(28px)',
  };
}

function scaleIn(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(20px)',
  };
}

export function HowWeWork() {
  const { ref: bannerRef, inView: bannerIn } = useInView<HTMLDivElement>();
  const { ref: headerRef, inView: headerIn } = useInView<HTMLDivElement>();
  const { ref: cardsRef, inView: cardsIn } = useInView<HTMLDivElement>();

  return (
    <div className="space-y-0">
      {/* ── Banner ── */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden rounded-3xl"
        style={scaleIn(bannerIn, 0)}
      >
        {/* Background image */}
        <Image
          src="/images/cover-page.jpeg"
          alt="Logistics operations"
          fill
          className="object-cover object-center"
        />
        {/* Navy overlay */}
        <div className="bg-navy/85 absolute inset-0" />

        {/* Content */}
        <div className="relative flex flex-col gap-6 px-8 py-14 md:flex-row md:items-center md:justify-between md:px-14 md:py-20">
          <div className="max-w-xl space-y-4">
            <h2
              className="text-2xl leading-tight font-extrabold text-white md:text-3xl lg:text-4xl"
              style={{
                fontFamily: 'var(--font-manrope)',
                ...fade(bannerIn, 200),
              }}
            >
              We&rsquo;re revolutionizing logistics
              <br />
              to meet a growing market
            </h2>
            <p
              className="max-w-md text-sm leading-relaxed text-white/65"
              style={{ fontFamily: 'var(--font-plus-jakarta)', ...fade(bannerIn, 350) }}
            >
              Our cutting-edge logistics platform combines innovative technologies and data-driven
              strategies to improve efficiency, reduce costs, and meet the growing demands of the
              market worldwide.
            </p>
          </div>

          <div style={fade(bannerIn, 500)}>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Learn More
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40">
                <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10h12M10 4l6 6-6 6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── How We Work ── */}
      <section className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container mx-auto">
          {/* Section header */}
          <div ref={headerRef} className="mb-12 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-2" style={fade(headerIn, 0)}>
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  How We Work
                </span>
              </div>
              <h2
                className="text-navy text-3xl leading-tight font-extrabold md:text-4xl lg:text-5xl"
                style={{ fontFamily: 'var(--font-manrope)', ...fade(headerIn, 120) }}
              >
                How We Works
              </h2>
            </div>
            <p
              className="text-grey text-sm leading-relaxed md:text-base"
              style={{ fontFamily: 'var(--font-plus-jakarta)', ...fade(headerIn, 220) }}
            >
              We provide smooth and efficient end-to-end consultation to understand your logistics
              requirements, develop tailored strategies, and deliver solutions that move your
              business forward.
            </p>
          </div>

          {/* Cards */}
          <div ref={cardsRef} className="grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`group flex flex-col justify-between rounded-3xl p-7 transition-shadow duration-300 ${
                  i === 1
                    ? 'shadow-navy/10 ring-navy/5 bg-white shadow-xl ring-1'
                    : 'bg-light-grey hover:shadow-navy/8 hover:bg-white hover:shadow-lg'
                }`}
                style={scaleIn(cardsIn, i * 130)}
              >
                <div className="space-y-3">
                  <p
                    className="text-red text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {step.number}
                  </p>
                  <h3
                    className="text-navy text-lg font-bold md:text-xl"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-grey text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Icon */}
                <div className="text-navy/25 group-hover:text-navy/40 mt-8 transition-colors duration-300">
                  {step.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
