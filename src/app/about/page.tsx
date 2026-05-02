'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useInView } from '@/lib/hooks';

/* ─── animation helpers ───────────────────────────────── */
function fadeUp(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(28px)',
  };
}
function fadeLeft(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateX(0)' : 'translateX(40px)',
  };
}
function scaleIn(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(0.96)',
  };
}

/* ─── data ────────────────────────────────────────────── */
const values = [
  {
    title: 'Reliability',
    desc: 'Consistent, on-time delivery you can count on for every shipment.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Innovation',
    desc: 'Leveraging cutting-edge technology to optimise every logistics process.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 7 7c0 2.4-1.2 4.5-3 5.7V17H8v-2.3C6.2 13.5 5 11.4 5 9a7 7 0 0 1 7-7z" />
      </svg>
    ),
  },
  {
    title: 'Customer Focus',
    desc: 'Tailored solutions built around your unique business requirements.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Sustainability',
    desc: 'Committed to eco-friendly practices in every aspect of our operations.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
];

const stats = [
  { number: '25+', label: 'Years of Industry Experience' },
  { number: '99%', label: 'On-Time Delivery Rate' },
  { number: '500+', label: 'Satisfied Clients Worldwide' },
  { number: '300+', label: 'Employees for Your Success' },
];

const timeline = [
  {
    year: '1999',
    title: 'Founded',
    desc: 'Athi Transporters was established as a regional road freight company serving East Africa.',
  },
  {
    year: '2005',
    title: 'Expansion',
    desc: 'Expanded services to include sea freight and customs brokerage across the continent.',
  },
  {
    year: '2012',
    title: 'Going Global',
    desc: 'Launched international air freight partnerships and opened offices in 5 new countries.',
  },
  {
    year: '2018',
    title: 'Technology Leap',
    desc: 'Introduced real-time shipment tracking and digital logistics management platform.',
  },
  {
    year: '2023',
    title: 'Industry Leader',
    desc: 'Recognised as one of the fastest-growing logistics companies in the region with 500+ clients.',
  },
];

const team = [
  { name: 'James Riley', role: 'CEO & Founder', image: '/images/trucks.jpeg' },
  { name: 'Emily Tran', role: 'Chief Operations Officer', image: '/images/cover-page.jpeg' },
  { name: 'Mark Douglas', role: 'Head of Customer Solutions', image: '/images/trucks.jpeg' },
  { name: 'Alex Kim', role: 'Director of Technology', image: '/images/cover-page.jpeg' },
];

const gallery = [
  '/images/cover-page.jpeg',
  '/images/trucks.jpeg',
  '/images/cover-page.jpeg',
  '/images/trucks.jpeg',
  '/images/cover-page.jpeg',
];

/* ─── Gallery carousel ────────────────────────────────── */
function Gallery({ inView }: { inView: boolean }) {
  const [idx, setIdx] = useState(0);
  const visible = 3;
  const max = gallery.length - visible;

  return (
    <div style={fadeUp(inView, 200)}>
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${idx * (100 / visible)}% - ${idx * (16 / visible)}px))`,
          }}
        >
          {gallery.map((src, i) => (
            <div key={i} className="min-w-[calc(33.333%-11px)] overflow-hidden rounded-2xl">
              <Image
                src={src}
                alt={`Fleet ${i + 1}`}
                width={500}
                height={320}
                className="h-56 w-full object-cover md:h-72"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="border-navy/20 text-navy hover:border-navy hover:bg-navy flex h-10 w-10 items-center justify-center rounded-full border-2 transition hover:text-white disabled:opacity-30"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M13 4l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="flex gap-2">
          {Array.from({ length: max + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all ${idx === i ? 'bg-red w-6' : 'bg-navy/20 w-2'}`}
            />
          ))}
        </div>
        <button
          onClick={() => setIdx((i) => Math.min(max, i + 1))}
          disabled={idx === max}
          className="border-navy/20 text-navy hover:border-navy hover:bg-navy flex h-10 w-10 items-center justify-center rounded-full border-2 transition hover:text-white disabled:opacity-30"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M7 4l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────── */
export default function AboutPage() {
  const { ref: heroRef, inView: heroIn } = useInView<HTMLDivElement>();
  const { ref: whoRef, inView: whoIn } = useInView<HTMLDivElement>();
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>();
  const { ref: galleryRef, inView: galleryIn } = useInView<HTMLDivElement>();
  const { ref: timelineRef, inView: timelineIn } = useInView<HTMLDivElement>();
  const { ref: teamRef, inView: teamIn } = useInView<HTMLDivElement>();
  const { ref: ctaRef, inView: ctaIn } = useInView<HTMLDivElement>();

  return (
    <div className="space-y-0">
      {/* ── 1. HERO ─────────────────────────────────────── */}
      <section className="relative min-h-96 overflow-hidden rounded-3xl lg:min-h-112">
        <Image
          src="/images/cover-page.jpeg"
          alt="About hero"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="bg-navy/80 absolute inset-0" />
        <div ref={heroRef} className="absolute inset-0 flex items-center justify-center">
          <div className="space-y-4 px-6 text-center">
            <p
              className="text-xs font-semibold tracking-widest text-white/60 uppercase"
              style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(heroIn, 0) }}
            >
              About Us
            </p>
            <h1
              className="text-4xl leading-tight font-extrabold text-white uppercase md:text-5xl lg:text-6xl"
              style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(heroIn, 150) }}
            >
              Driven by a<br />
              Talented Team
            </h1>
            <p
              className="mx-auto max-w-lg text-sm leading-relaxed text-white/70 md:text-base"
              style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(heroIn, 300) }}
            >
              Delivering excellence through tailored logistics solutions that drive efficiency,
              innovation, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. WHO ARE WE ───────────────────────────────── */}
      <section className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container mx-auto">
          <div ref={whoRef} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <div style={fadeUp(whoIn, 0)}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="bg-red h-2.5 w-2.5 rounded-full" />
                  <span
                    className="text-navy text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Who Are We
                  </span>
                </div>
                <h2
                  className="text-navy text-3xl leading-tight font-extrabold md:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  A Global Logistics Partner <span className="text-red">Built on Trust</span>
                </h2>
              </div>
              <p
                className="text-grey text-sm leading-relaxed md:text-base"
                style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(whoIn, 120) }}
              >
                Athi Transporters is a full-service logistics company providing end-to-end supply
                chain solutions across air, sea, rail, and road networks. Founded with a commitment
                to reliability and innovation, we have grown into a trusted partner for businesses
                of all sizes — from local SMEs to multinational corporations.
              </p>
              <p
                className="text-grey text-sm leading-relaxed md:text-base"
                style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(whoIn, 200) }}
              >
                Our team of logistics experts works tirelessly to design solutions that are
                efficient, cost-effective, and tailored to your exact needs — ensuring every
                shipment arrives safely and on time.
              </p>
            </div>
            <div style={fadeLeft(whoIn, 150)}>
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src="/images/trucks.jpeg"
                  alt="Athi Transporters fleet"
                  width={700}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="group bg-light-grey hover:bg-navy rounded-2xl p-6 transition-all duration-300 hover:shadow-lg"
                style={scaleIn(whoIn, 350 + i * 100)}
              >
                <div className="bg-red/10 text-red mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-white/10 group-hover:text-white">
                  {v.icon}
                </div>
                <h3
                  className="text-navy mb-2 font-bold transition-colors group-hover:text-white"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-grey text-sm leading-relaxed transition-colors group-hover:text-white/70"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. STATS ────────────────────────────────────── */}
      <section className="bg-navy py-16 md:py-20">
        <div className="container mx-auto">
          <div ref={statsRef} className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className="text-center" style={fadeUp(statsIn, i * 100)}>
                <p
                  className="text-red text-4xl font-extrabold md:text-5xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  {s.number}
                </p>
                <p
                  className="mt-2 text-sm leading-snug text-white/70 md:text-base"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. GALLERY ──────────────────────────────────── */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto">
          <div ref={galleryRef}>
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex items-center gap-2" style={fadeUp(galleryIn, 0)}>
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Freight Journey
                </span>
              </div>
              <h2
                className="text-navy text-3xl font-extrabold md:text-4xl"
                style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(galleryIn, 120) }}
              >
                Fleet in Action
              </h2>
            </div>
            <Gallery inView={galleryIn} />
          </div>
        </div>
      </section>

      {/* ── 5. TIMELINE ─────────────────────────────────── */}
      <section className="bg-light-grey py-16 md:py-24">
        <div className="container mx-auto">
          <div ref={timelineRef}>
            <div className="mb-12 text-center">
              <div className="mb-3 inline-flex items-center gap-2" style={fadeUp(timelineIn, 0)}>
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Journey
                </span>
              </div>
              <h2
                className="text-navy text-3xl font-extrabold md:text-4xl"
                style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(timelineIn, 120) }}
              >
                Our History Since Inception
              </h2>
            </div>

            <div className="relative mx-auto max-w-3xl">
              <div className="bg-navy/15 absolute top-0 left-6 h-full w-px md:left-1/2" />
              <div className="space-y-10">
                {timeline.map((item, i) => (
                  <div
                    key={item.year}
                    className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    style={fadeUp(timelineIn, i * 120)}
                  >
                    <div
                      className={`ml-14 flex-1 md:ml-0 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}
                    >
                      <div className="rounded-2xl bg-white p-5 shadow-sm">
                        <span
                          className="text-red mb-2 inline-block text-sm font-bold"
                          style={{ fontFamily: 'var(--font-manrope)' }}
                        >
                          {item.year}
                        </span>
                        <h3
                          className="text-navy mb-1 font-bold"
                          style={{ fontFamily: 'var(--font-manrope)' }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-grey text-sm leading-relaxed"
                          style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <div className="bg-red absolute top-5 left-4 flex h-5 w-5 items-center justify-center rounded-full shadow-md ring-4 ring-white md:left-1/2 md:-translate-x-1/2">
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. TEAM ─────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto">
          <div ref={teamRef}>
            <div className="mb-12 text-center">
              <div className="mb-3 inline-flex items-center gap-2" style={fadeUp(teamIn, 0)}>
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Team
                </span>
              </div>
              <h2
                className="text-navy mx-auto max-w-xl text-3xl leading-tight font-extrabold md:text-4xl"
                style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(teamIn, 120) }}
              >
                Logistics Experts Committed to Delivering Your Success
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, i) => (
                <div
                  key={member.name}
                  className="group bg-light-grey overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-lg"
                  style={scaleIn(teamIn, i * 100)}
                >
                  <div className="overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={400}
                      height={300}
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3
                      className="text-navy font-bold"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-red text-sm"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. CTA ──────────────────────────────────────── */}
      <section className="pb-8 md:pb-12">
        <div className="container mx-auto">
          <div
            ref={ctaRef}
            className="relative overflow-hidden rounded-3xl"
            style={scaleIn(ctaIn, 0)}
          >
            <Image
              src="/images/cover-page.jpeg"
              alt="CTA"
              fill
              className="object-cover object-center"
            />
            <div className="bg-navy/80 absolute inset-0" />
            <div className="relative flex flex-col items-start justify-between gap-6 px-8 py-14 md:flex-row md:items-center md:px-14">
              <div className="max-w-lg space-y-3" style={fadeUp(ctaIn, 200)}>
                <h2
                  className="text-2xl leading-tight font-extrabold text-white md:text-3xl lg:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Streamline Your Logistics Today!
                </h2>
                <p
                  className="text-sm leading-relaxed text-white/65"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  Partner with Athi Transporters and discover what seamless, reliable logistics can
                  do for your business.
                </p>
              </div>
              <div style={fadeUp(ctaIn, 380)}>
                <Link
                  href="/contact"
                  className="text-navy inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold transition-all hover:bg-white/90 hover:shadow-lg"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Get a Free Quote
                  <span className="bg-navy flex h-7 w-7 items-center justify-center rounded-full">
                    <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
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
        </div>
      </section>
    </div>
  );
}
