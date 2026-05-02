'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/hooks';

/* ─── helpers ─────────────────────────────────────────── */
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
    transform: inView ? 'translateX(0)' : 'translateX(44px)',
  };
}
function scaleIn(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(0.95)',
  };
}

const stats = [
  { number: '25+', label: 'Years of Industry Experience' },
  { number: '300+', label: 'Employees for Your Success' },
  { number: '500+', label: 'Satisfied Clients Worldwide' },
  { number: '99%', label: 'On-Time Delivery Rate' },
];

const services = [
  {
    title: 'Customs Brokerage',
    desc: 'Navigating customs with ease, ensuring your goods clear borders swiftly and compliantly.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 12h6M12 9v6" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Warehousing & Distribution',
    desc: 'Secure storage and efficient distribution solutions to keep your inventory flowing smoothly.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="10" width="22" height="11" rx="1" />
        <path d="M1 10l11-7 11 7M9 21V14h6v7" />
      </svg>
    ),
  },
  {
    title: 'Supply Chain Management',
    desc: 'Optimizing every step of your supply chain for streamlined, cost-effective operations.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M12 7v4M12 11l-5 6M12 11l5 6" />
      </svg>
    ),
  },
  {
    title: 'Cross-Border Solutions',
    desc: 'Seamless cross-border logistics to connect your business with international markets.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Last-Mile Delivery',
    desc: 'Fast, reliable, and customer-focused delivery to the final destination — every time.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
        <rect x="9" y="11" width="14" height="10" rx="2" />
        <circle cx="12" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
      </svg>
    ),
  },
  {
    title: 'Project Cargo Handling',
    desc: 'Specialized handling for oversized or complex shipments, with tailored logistics solutions.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
  },
];

const partners = [
  { src: '/images/Dangote.svg', alt: 'Dangote' },
  { src: '/images/engen.jpg', alt: 'Engen' },
  { src: '/images/polytra.jpeg', alt: 'Polytra' },
  { src: '/images/reload.png', alt: 'Reload' },
  { src: '/images/steinweg.jpg', alt: 'Steinweg' },
  { src: '/images/vscargo.jpg', alt: 'VS Cargo' },
];

const steps = [
  {
    number: '01',
    title: 'In-Depth Consultation',
    desc: 'We start by thoroughly assessing your logistics needs, challenges, and objectives to build a complete picture of what your business requires.',
  },
  {
    number: '02',
    title: 'Strategic Planning',
    desc: 'Our experts design a customised delivery plan selecting optimal routes, freight modes, and timelines that balance speed and cost.',
  },
  {
    number: '03',
    title: 'Efficient Execution',
    desc: 'We coordinate every shipment detail with precision, maintaining full visibility and proactive communication throughout the journey.',
  },
  {
    number: '04',
    title: 'On-Time Delivery',
    desc: 'Your cargo arrives safely, on schedule, with full documentation and post-delivery follow-up to ensure complete satisfaction.',
  },
];

export default function ServicesPage() {
  const { ref: heroRef, inView: heroIn } = useInView<HTMLDivElement>();
  const { ref: communityRef, inView: communityIn } = useInView<HTMLDivElement>();
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>();
  const { ref: servicesRef, inView: servicesIn } = useInView<HTMLDivElement>();
  const { ref: processRef, inView: processIn } = useInView<HTMLDivElement>();
  const { ref: ctaRef, inView: ctaIn } = useInView<HTMLDivElement>();

  return (
    <div>
      {/* 1. HERO */}
      <section ref={heroRef} className="bg-white py-20 text-center md:py-28">
        <div className="container mx-auto">
          <div className="mb-4 inline-flex items-center gap-2" style={fadeUp(heroIn, 0)}>
            <span className="bg-red h-2.5 w-2.5 rounded-full" />
            <span
              className="text-navy text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              What We Offer
            </span>
          </div>
          <h1
            className="text-navy mx-auto mb-5 max-w-2xl text-4xl leading-tight font-extrabold md:text-5xl lg:text-6xl"
            style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(heroIn, 120) }}
          >
            Logistics Services
          </h1>
          <p
            className="text-grey mx-auto max-w-xl text-base leading-relaxed md:text-lg"
            style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(heroIn, 240) }}
          >
            Our comprehensive logistics solution is designed to optimize your supply chain and
            enhance your business operations.
          </p>
        </div>
      </section>

      {/* 2. COMMUNITY / PARTNERS */}
      <section className="bg-light-grey py-16 md:py-20">
        <div className="container mx-auto">
          <div ref={communityRef} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <div style={fadeUp(communityIn, 0)}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="bg-red h-2.5 w-2.5 rounded-full" />
                  <span
                    className="text-navy text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Our Partners
                  </span>
                </div>
                <h2
                  className="text-navy text-3xl leading-tight font-extrabold md:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Join a Growing Community of Business and{' '}
                  <span className="text-red">Logistics Partners</span>
                </h2>
              </div>
              <p
                className="text-grey text-sm leading-relaxed md:text-base"
                style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(communityIn, 140) }}
              >
                We collaborate with leading businesses across industries to deliver seamless,
                integrated logistics solutions. Our partner network spans continents, enabling us to
                provide global reach with local expertise.
              </p>
              <div style={fadeUp(communityIn, 260)}>
                <Link
                  href="/contact"
                  className="bg-navy hover:bg-navy/90 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Join With Us
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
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
            <div className="grid grid-cols-3 gap-4" style={fadeLeft(communityIn, 100)}>
              {partners.map((p, i) => (
                <div
                  key={p.alt}
                  className="flex h-20 items-center justify-center overflow-hidden rounded-2xl bg-white p-3 shadow-sm"
                  style={scaleIn(communityIn, 200 + i * 60)}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={100}
                    height={60}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS */}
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

      {/* 4. SERVICES GRID */}
      <section className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container mx-auto">
          <div ref={servicesRef}>
            <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <div className="mb-4 flex items-center gap-2" style={fadeUp(servicesIn, 0)}>
                  <span className="bg-red h-2.5 w-2.5 rounded-full" />
                  <span
                    className="text-navy text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Our Services
                  </span>
                </div>
                <h2
                  className="text-navy text-3xl leading-tight font-extrabold md:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(servicesIn, 120) }}
                >
                  Comprehensive Services Tailored to{' '}
                  <span className="text-red">Meet Your Unique Needs</span>
                </h2>
              </div>
              <p
                className="text-grey text-sm leading-relaxed md:text-base"
                style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(servicesIn, 220) }}
              >
                From customs clearance to last-mile delivery, our end-to-end service portfolio
                covers every stage of your supply chain with expertise, speed, and care.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <div
                  key={s.title}
                  className="group hover:border-navy/10 flex flex-col rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={scaleIn(servicesIn, 300 + i * 80)}
                >
                  <div className="bg-red/10 text-red group-hover:bg-navy mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white">
                    {s.icon}
                  </div>
                  <h3
                    className="text-navy mb-3 text-lg font-bold"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-grey mb-6 flex-1 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {s.desc}
                  </p>
                  <Link
                    href="/contact"
                    className="text-navy hover:text-red inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Get Started
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10h12M10 4l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section className="bg-light-grey py-16 md:py-24">
        <div className="container mx-auto">
          <div ref={processRef} className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-3xl" style={scaleIn(processIn, 0)}>
              <Image
                src="/images/cover-page.jpeg"
                alt="Our proven process"
                width={700}
                height={600}
                className="h-full w-full object-cover lg:h-150"
              />
            </div>
            <div className="space-y-8">
              <div style={fadeUp(processIn, 150)}>
                <div className="mb-4 flex items-center gap-2">
                  <span className="bg-red h-2.5 w-2.5 rounded-full" />
                  <span
                    className="text-navy text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    How It Works
                  </span>
                </div>
                <h2
                  className="text-navy text-3xl leading-tight font-extrabold md:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Proven Process <span className="text-red">for Excellence</span>
                </h2>
                <p
                  className="text-grey mt-4 text-sm leading-relaxed md:text-base"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  With over 25 years of industry experience, our process is refined for reliability,
                  transparency, and consistent results every single time.
                </p>
              </div>
              <div className="space-y-5">
                {steps.map((step, i) => (
                  <div
                    key={step.number}
                    className="flex gap-5 rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                    style={fadeUp(processIn, 280 + i * 110)}
                  >
                    <div
                      className="bg-navy flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      {step.number}
                    </div>
                    <div>
                      <h3
                        className="text-navy mb-1 font-bold"
                        style={{ fontFamily: 'var(--font-manrope)' }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-grey text-sm leading-relaxed"
                        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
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
                  Discover a world of effortless and seamless logistics, ready to transform the way
                  you move forward.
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
