'use client';

import Image from 'next/image';
import { useInView } from '@/lib/hooks';

/* ─── animation helper ─────────────────────────────────────── */
function fadeUp(inView: boolean, delay = 0) {
  return {
    style: {
      transitionDelay: `${delay}ms`,
      transitionDuration: '600ms',
      transitionProperty: 'opacity, transform',
      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(32px)',
    },
  };
}

/* ─── pill chips at the top ────────────────────────────────── */
const chips = [
  {
    label: 'Reliability',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    label: 'Satisfaction',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
      </svg>
    ),
  },
  {
    label: 'Sustainability',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
];

export function CoreValues() {
  const { ref: headerRef, inView: headerIn } = useInView<HTMLDivElement>();
  const { ref: chipsRef, inView: chipsIn } = useInView<HTMLDivElement>();
  const { ref: gridRef, inView: gridIn } = useInView<HTMLDivElement>();

  return (
    <section className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto">
        {/* ── Header ── */}
        <div ref={headerRef} className="mb-10 text-center">
          {/* Badge */}
          <div {...fadeUp(headerIn, 0)} className="mb-4 inline-flex items-center gap-2">
            <span className="bg-red h-2.5 w-2.5 rounded-full" />
            <span
              className="text-navy text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Core Values
            </span>
          </div>

          {/* Heading */}
          <h2
            {...fadeUp(headerIn, 100)}
            className="text-navy mb-4 text-3xl leading-tight font-extrabold md:text-4xl lg:text-5xl"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Built on <span className="text-red">Trust and Excellence</span>
          </h2>

          {/* Sub */}
          <p
            {...fadeUp(headerIn, 200)}
            className="text-grey mx-auto max-w-xl text-base"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            We foster strong relationships by staying true to our values of integrity, quality, and
            accountability.
          </p>
        </div>

        {/* ── Chips ── */}
        <div ref={chipsRef} className="mb-10 flex flex-wrap items-center justify-center gap-3">
          {chips.map((chip, i) => (
            <div
              key={chip.label}
              className="bg-light-grey text-navy flex items-center gap-2 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-semibold shadow-sm"
              style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(chipsIn, i * 100).style }}
            >
              <span className="text-grey">{chip.icon}</span>
              {chip.label}
            </div>
          ))}
        </div>

        {/* ── Bento grid ── */}
        <div ref={gridRef} className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {/* 1 — Reliability: text only, top-left */}
          <div
            {...fadeUp(gridIn, 0)}
            className="bg-light-grey flex flex-col justify-between rounded-3xl p-6 md:row-span-1"
          >
            <div className="text-navy mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <p
                className="text-grey mb-2 text-xs font-semibold tracking-widest uppercase"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Reliability
              </p>
              <p
                className="text-navy text-base leading-snug font-bold"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                We ensure every delivery meets our high standards, from start to finish.
              </p>
            </div>
          </div>

          {/* 2 — Satisfaction: tall text, middle spanning both rows */}
          <div
            {...fadeUp(gridIn, 150)}
            className="bg-navy flex flex-col justify-center rounded-3xl p-6 md:row-span-2"
          >
            <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
              </svg>
            </div>
            <p
              className="mb-3 text-xs font-semibold tracking-widest text-white/50 uppercase"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Satisfaction
            </p>
            <p
              className="mb-4 text-xl leading-snug font-bold text-white md:text-2xl"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Your needs are our priority – every mile of the journey.
            </p>
            <p
              className="text-sm leading-relaxed text-white/70"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              We go beyond logistics to deliver peace of mind. Our dedicated team ensures every
              client receives personalised attention and timely updates at every step.
            </p>
          </div>

          {/* 3 — Sustainability: image card, right spanning both rows */}
          <div
            {...fadeUp(gridIn, 300)}
            className="relative overflow-hidden rounded-3xl md:row-span-2"
          >
            <Image src="/images/trucks.jpeg" alt="Sustainability" fill className="object-cover" />
            <div className="from-navy/80 via-navy/20 absolute inset-0 bg-linear-to-t to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <p
                className="mb-2 text-xs font-semibold tracking-widest text-white/60 uppercase"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Sustainability
              </p>
              <p
                className="text-base leading-snug font-bold text-white md:text-lg"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Committed to eco-friendly practices in every aspect of our service.
              </p>
            </div>
          </div>

          {/* 4 — Innovation: image card, bottom-left */}
          <div {...fadeUp(gridIn, 100)} className="relative overflow-hidden rounded-3xl">
            <Image src="/images/cover-page.jpeg" alt="Innovation" fill className="object-cover" />
            <div className="from-navy/80 via-navy/10 absolute inset-0 bg-linear-to-t to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p
                className="mb-1 text-xs font-semibold tracking-widest text-white/60 uppercase"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Innovation
              </p>
              <p
                className="text-sm leading-snug font-bold text-white md:text-base"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Embracing the latest technology for a seamless logistics experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
