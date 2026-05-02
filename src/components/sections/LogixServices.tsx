'use client';

import Link from 'next/link';
import { useInView } from '@/lib/hooks';

const services = [
  {
    title: 'Customs Brokerage',
    description:
      'Navigating customs with ease, ensuring your goods clear borders swiftly and compliantly.',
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
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 12h6M12 9v6" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Warehousing & Distribution',
    description:
      'Secure storage and efficient distribution solutions to keep your inventory flowing smoothly.',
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
        <rect x="1" y="10" width="22" height="11" rx="1" />
        <path d="M1 10l11-7 11 7" />
        <path d="M9 21V14h6v7" />
      </svg>
    ),
  },
  {
    title: 'Supply Chain Management',
    description:
      'Optimizing every step of your supply chain for streamlined, cost-effective operations.',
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
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M12 7v4M12 11l-5 6M12 11l5 6" />
      </svg>
    ),
  },
  {
    title: 'Cross-Border Solutions',
    description:
      'Seamless cross-border logistics to connect your business with international markets.',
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
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Last-Mile Delivery',
    description:
      'Fast, reliable, and customer-focused delivery to the final destination — every time.',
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
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
        <rect x="9" y="11" width="14" height="10" rx="2" />
        <circle cx="12" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
      </svg>
    ),
  },
  {
    title: 'Project Cargo Handling',
    description:
      'Specialized handling for oversized or complex shipments, with tailored logistics solutions.',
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
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
  },
];

function fade(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  };
}

export function LogixServices() {
  const { ref: headRef, inView: headIn } = useInView<HTMLDivElement>();
  const { ref: listRef, inView: listIn } = useInView<HTMLDivElement>();

  return (
    <section className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto">
        {/* Header */}
        <div ref={headRef} className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2" style={fade(headIn, 0)}>
            <span className="bg-red h-2.5 w-2.5 rounded-full" />
            <span
              className="text-navy text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Our Logistic Services
            </span>
          </div>
          <h2
            className="text-navy mx-auto max-w-3xl text-3xl leading-tight font-extrabold md:text-4xl lg:text-5xl"
            style={{ fontFamily: 'var(--font-manrope)', ...fade(headIn, 120) }}
          >
            Comprehensive Athi Transporters Services Tailored to{' '}
            <span className="text-red">Meet Your Unique Needs</span>
          </h2>
        </div>

        {/* Service rows */}
        <div ref={listRef} className="mx-auto max-w-4xl space-y-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group hover:border-navy/8 flex items-center gap-5 rounded-2xl border border-transparent px-6 py-5 transition-all duration-300 hover:shadow-md ${
                i === 0 ? 'bg-navy/8' : 'bg-light-grey hover:bg-white'
              }`}
              style={fade(listIn, i * 90)}
            >
              {/* Icon box */}
              <div className="bg-red/10 text-red group-hover:bg-red/15 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <p
                className="text-navy w-56 shrink-0 text-base font-bold md:text-lg"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                {service.title}
              </p>

              {/* Divider */}
              <div className="bg-navy/10 hidden h-8 w-px shrink-0 md:block" />

              {/* Description */}
              <p
                className="text-grey hidden flex-1 text-sm leading-relaxed md:block"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                {service.description}
              </p>

              {/* Arrow button */}
              <Link
                href="/services"
                className="bg-navy group-hover:bg-red ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:scale-110"
                aria-label={`Learn more about ${service.title}`}
              >
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10h12M10 4l6 6-6 6"
                    stroke="white"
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
    </section>
  );
}
