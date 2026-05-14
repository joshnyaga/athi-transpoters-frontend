'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useInView } from '@/lib/hooks';

/* ─── Animation helpers ───────────────────────────────────────── */
function mountAnim(delay: number): React.CSSProperties {
  return { animation: `fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms both` };
}
function scrollFade(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'none' : 'translateY(24px)',
  };
}

/* ─── Shared UI ───────────────────────────────────────────────── */
function Badge({ label }: { label: string }) {
  return (
    <p
      className="mb-3 text-sm font-bold tracking-widest uppercase"
      style={{ color: 'var(--color-red)', fontFamily: 'var(--font-manrope)' }}
    >
      {label}
    </p>
  );
}
function Underline() {
  return (
    <div
      className="mx-auto mt-4 h-1 w-14 rounded-full"
      style={{ background: 'var(--color-red)' }}
    />
  );
}

/* ─── Data ────────────────────────────────────────────────────── */
const services = [
  {
    title: 'Road Freight',
    desc: 'Efficient and timely transport across local and regional routes.',
    image: '/images/truck.png',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Bulk Transport',
    desc: 'Safe and reliable transport of liquids, fuels, and bulk materials.',
    image: '/images/tanker.png',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="12" rx="10" ry="5" />
        <path d="M2 12v4c0 2.76 4.48 5 10 5s10-2.24 10-5v-4" />
        <path d="M2 8c0 2.76 4.48 5 10 5s10-2.24 10-5" />
      </svg>
    ),
  },
  {
    title: 'Logistics Solutions',
    desc: 'End-to-end logistics support tailored to meet your business needs.',
    image: '/images/containers.png',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
  },
  {
    title: 'Safe & Secure',
    desc: 'Your cargo is handled with care, safety, and integrity.',
    image: '/images/operator.png',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

const reasons = [
  {
    title: 'Reliability',
    desc: 'We deliver on time, every time. Your cargo is our responsibility.',
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: 'Experienced Team',
    desc: 'Our skilled team ensures smooth operations and excellent service every step of the way.',
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Modern Fleet',
    desc: 'Well-maintained fleet equipped for safe and efficient transportation.',
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Customer First',
    desc: 'We build long-term partnerships through trust, transparency, and results.',
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

const customers = [
  { src: '/images/Dangote.svg', alt: 'Dangote' },
  { src: '/images/engen.jpg', alt: 'Engen' },
  { src: '/images/polytra.jpeg', alt: 'Polytra' },
  { src: '/images/reload.png', alt: 'Reload' },
  { src: '/images/steinweg.jpg', alt: 'Steinweg' },
  { src: '/images/vscargo.jpg', alt: 'VS Cargo' },
];

const fleetItems = [
  { src: '/images/truck.png', label: 'Long-Haul Trucks' },
  { src: '/images/truck2.png', label: 'Heavy Transport' },
  { src: '/images/tanker.png', label: 'Tanker Fleet' },
  { src: '/images/containers.png', label: 'Container Handling' },
  { src: '/images/operator.png', label: 'Trained Operators' },
];

/* ─── HERO ────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section id="home" className="relative min-h-[calc(100svh-64px)] overflow-hidden">
      {/* Full-bleed background image — centred on mobile, right-anchored on desktop */}
      <Image
        src="/images/truck2.png"
        alt="Athi Transporters truck on the road"
        fill
        priority
        className="object-cover object-center lg:object-right"
      />

      {/* Desktop: white left → transparent right */}
      <div className="absolute inset-0 hidden bg-linear-to-r from-white via-white/90 via-40% to-white/10 lg:block" />

      {/* Mobile: white top-left corner fades diagonally so truck is visible bottom-right */}
      <div className="absolute inset-0 bg-linear-to-br from-white/90 via-white/50 via-50% to-transparent lg:hidden" />

      {/* Mobile: black tint so text stays sharp over the image */}
      <div className="absolute inset-0 bg-black/60 lg:hidden" />

      {/* Content */}
      <div className="relative flex min-h-[calc(100svh-64px)] items-center px-8 py-20 sm:px-12 lg:px-16 xl:px-24">
        <div className="max-w-lg">
          <h1
            className="text-navy lg:text-navy text-4xl leading-[1.1] font-extrabold uppercase max-lg:text-white sm:text-5xl xl:text-6xl"
            style={{ fontFamily: 'var(--font-manrope)', ...mountAnim(80) }}
          >
            Reliable
            <br />
            Logistics.
            <br />
            <em className="not-italic">Nationwide</em>
            <br />
            <em className="not-italic">Reach.</em>
          </h1>

          <div
            className="mt-5 h-1 w-14 rounded-full"
            style={{ background: 'var(--color-red)', ...mountAnim(180) }}
          />

          <p
            className="text-grey mt-6 max-w-md text-sm leading-relaxed max-lg:text-white/80"
            style={{ fontFamily: 'var(--font-plus-jakarta)', ...mountAnim(280) }}
          >
            At Athi Transporters, we deliver more than cargo — we deliver peace of mind. With a
            modern fleet, experienced team, and customer-first approach, your goods are always in
            safe hands.
          </p>

          <div className="mt-8 flex flex-wrap gap-4" style={mountAnim(380)}>
            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
              style={{ background: 'var(--color-navy)', fontFamily: 'var(--font-manrope)' }}
            >
              OUR SERVICES
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10h12M10 4l6 6-6 6"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="hover:text-navy lg:border-navy lg:text-navy lg:hover:bg-navy inline-flex items-center gap-3 rounded border-2 border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white lg:hover:text-white"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              CONTACT US
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10h12M10 4l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES ────────────────────────────────────────────────── */
function ServicesSection() {
  const { ref: headRef, inView: headIn } = useInView<HTMLDivElement>();
  const { ref: cardsRef, inView: cardsIn } = useInView<HTMLDivElement>();

  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="mb-14 text-center">
          <div style={scrollFade(headIn, 0)}>
            <Badge label="Our Services" />
          </div>
          <h2
            className="text-navy text-3xl font-extrabold lg:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)', ...scrollFade(headIn, 100) }}
          >
            Comprehensive Logistics Solutions
          </h2>
          <div style={scrollFade(headIn, 180)}>
            <Underline />
          </div>
          <p
            className="text-grey mx-auto mt-5 max-w-xl text-sm leading-relaxed"
            style={{ fontFamily: 'var(--font-plus-jakarta)', ...scrollFade(headIn, 250) }}
          >
            We provide end-to-end transport and logistics services tailored to your business needs.
          </p>
        </div>

        <div ref={cardsRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl"
              style={scrollFade(cardsIn, i * 100)}
            >
              <div className="relative h-48">
                <Image
                  src={svc.image}
                  alt={svc.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
                    style={{ background: 'var(--color-navy)' }}
                  >
                    {svc.icon}
                  </div>
                </div>
              </div>
              <div className="mt-8 px-5 pb-6 text-center">
                <h3
                  className="text-navy text-xs font-extrabold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-grey mt-2 text-xs leading-relaxed"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {svc.desc}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold transition hover:opacity-70"
                  style={{ color: 'var(--color-red)', fontFamily: 'var(--font-manrope)' }}
                >
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 10h12M10 4l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US ───────────────────────────────────────────── */
function WhyUsSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="about" className="py-20" style={{ background: 'var(--color-navy)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="mb-16 text-center">
          <div style={scrollFade(inView, 0)}>
            <Badge label="Why Choose Us?" />
          </div>
          <h2
            className="text-3xl font-extrabold text-white lg:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)', ...scrollFade(inView, 100) }}
          >
            Your Trusted Logistics Partner
          </h2>
          <div style={scrollFade(inView, 180)}>
            <div
              className="mx-auto mt-4 h-1 w-14 rounded-full"
              style={{ background: 'var(--color-red)' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`px-6 py-8 text-center ${i < reasons.length - 1 ? 'border-r border-white/20' : ''}`}
              style={scrollFade(inView, 260 + i * 100)}
            >
              <div className="mb-4 flex justify-center" style={{ color: 'var(--color-red)' }}>
                {r.icon}
              </div>
              <h3
                className="text-xs font-extrabold tracking-widest text-white uppercase"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                {r.title}
              </h3>
              <p
                className="mt-3 text-xs leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.60)', fontFamily: 'var(--font-plus-jakarta)' }}
              >
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FLEET + CUSTOMERS ───────────────────────────────────────── */
function FleetSection() {
  const { ref: headRef, inView: headIn } = useInView<HTMLDivElement>();
  const { ref: gridRef, inView: gridIn } = useInView<HTMLDivElement>();
  const { ref: custRef, inView: custIn } = useInView<HTMLDivElement>();

  return (
    <section id="fleet" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="mb-12 text-center">
          <div style={scrollFade(headIn, 0)}>
            <Badge label="Our Fleet" />
          </div>
          <h2
            className="text-navy text-3xl font-extrabold lg:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)', ...scrollFade(headIn, 100) }}
          >
            Built for Every Haul
          </h2>
          <div style={scrollFade(headIn, 180)}>
            <div
              className="mx-auto mt-4 h-1 w-14 rounded-full"
              style={{ background: 'var(--color-red)' }}
            />
          </div>
        </div>

        <div ref={gridRef} className="mb-20 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {fleetItems.map((item, i) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden rounded-xl ${i === 4 ? 'col-span-2 lg:col-span-1' : ''}`}
              style={scrollFade(gridIn, i * 80)}
            >
              <div className="relative h-52">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="from-navy/70 absolute inset-0 flex items-end bg-linear-to-t to-transparent">
                  <span
                    className="p-4 text-sm font-bold text-white"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={custRef} className="text-center">
          <div style={scrollFade(custIn, 0)}>
            <Badge label="Our Customers" />
          </div>
          <h2
            className="text-navy text-3xl font-extrabold lg:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)', ...scrollFade(custIn, 100) }}
          >
            Trusted By Leading Businesses
          </h2>
          <div style={scrollFade(custIn, 180)}>
            <div
              className="mx-auto mt-4 h-1 w-14 rounded-full"
              style={{ background: 'var(--color-red)' }}
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-10">
            {customers.map((c, i) => (
              <div
                key={c.alt}
                className="flex h-14 w-32 items-center justify-center grayscale transition-all duration-300 hover:grayscale-0"
                style={scrollFade(custIn, 260 + i * 60)}
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={120}
                  height={56}
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─────────────────────────────────────────────────── */
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  }

  const contactInfo = [
    {
      label: 'CALL US',
      value: '+265 999 123 456',
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      label: 'EMAIL US',
      value: 'info@athitransporters.com',
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    {
      label: 'VISIT US',
      value: 'Lilongwe, Malawi',
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-20" style={{ background: 'var(--color-navy)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left */}
          <div style={scrollFade(inView, 0)}>
            <Badge label="Get in Touch" />
            <h2
              className="text-3xl font-extrabold text-white lg:text-4xl"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Let&apos;s Move Your
              <br />
              Business Forward
            </h2>
            <div
              className="mt-4 h-1 w-14 rounded-full"
              style={{ background: 'var(--color-red)' }}
            />
            <p
              className="mt-5 max-w-sm text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.60)', fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Have questions or need a quote? We&apos;re here to help.
            </p>

            <div className="mt-8 space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ background: 'var(--color-red)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold tracking-widest uppercase"
                      style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-manrope)' }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-sm font-semibold text-white"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <span
                className="text-2xl font-extrabold text-white"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                ATHI <span style={{ color: 'var(--color-red)' }}>TRANSPORTERS</span>
              </span>
            </div>
          </div>

          {/* Right: form */}
          <div style={scrollFade(inView, 180)}>
            {sent ? (
              <div
                className="flex min-h-72 items-center justify-center rounded-xl p-8 text-center"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <div>
                  <div className="mb-4 flex justify-center" style={{ color: 'var(--color-red)' }}>
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Message Sent!
                  </h3>
                  <p
                    className="mt-2 text-sm"
                    style={{
                      color: 'rgba(255,255,255,0.60)',
                      fontFamily: 'var(--font-plus-jakarta)',
                    }}
                  >
                    We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold transition hover:opacity-70"
                    style={{ color: 'var(--color-red)', fontFamily: 'var(--font-manrope)' }}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="text-navy w-full rounded px-4 py-3 text-sm outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.95)',
                    fontFamily: 'var(--font-plus-jakarta)',
                  }}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="text-navy w-full rounded px-4 py-3 text-sm outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.95)',
                    fontFamily: 'var(--font-plus-jakarta)',
                  }}
                />
                <textarea
                  placeholder="Your Message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="text-navy w-full resize-none rounded px-4 py-3 text-sm outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.95)',
                    fontFamily: 'var(--font-plus-jakarta)',
                  }}
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded py-3 text-sm font-bold text-white transition hover:opacity-90"
                  style={{ background: 'var(--color-red)', fontFamily: 'var(--font-manrope)' }}
                >
                  SEND MESSAGE
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 10h12M10 4l6 6-6 6"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
          style={{ borderColor: 'rgba(255,255,255,0.15)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-plus-jakarta)' }}
          >
            &copy; {new Date().getFullYear()} Athi Transporters. All Rights Reserved.
          </p>
          <div className="flex gap-3">
            {(
              [
                <svg key="fb" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>,
                <svg key="li" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>,
                <svg key="wa" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>,
              ] as React.ReactNode[]
            ).map((icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white transition hover:opacity-80"
                style={{ background: 'rgba(255,255,255,0.10)' }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <FleetSection />
      <ContactSection />
    </>
  );
}
