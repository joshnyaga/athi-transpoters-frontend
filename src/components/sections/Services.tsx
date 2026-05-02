'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/hooks';

const tabs = [
  {
    id: 'air',
    label: 'Air Freight',
    image: '/images/cover-page.jpeg',
    title: 'Fast, reliable shipping for high-priority items across the globe.',
    description:
      "When time is of the essence and your cargo cannot afford delays, Air Freight provides the ultimate solution for businesses and individuals who demand speed without compromising on accuracy. This premium shipping method leverages the world's most extensive airline networks to transport everything from critical medical supplies to perishable goods through value electronics and urgent business documents.",
  },
  {
    id: 'sea',
    label: 'Sea Freight',
    image: '/images/trucks.jpeg',
    title: 'Cost-effective ocean shipping for large-volume cargo worldwide.',
    description:
      'Sea Freight is the backbone of global trade, offering an economical and reliable solution for transporting large volumes of goods across international waters. Whether you need full container loads or flexible groupage options, our sea freight services connect you to major ports worldwide with consistent schedules and competitive rates.',
  },
  {
    id: 'rail',
    label: 'Rail Freight',
    image: '/images/cover-page.jpeg',
    title: 'Efficient overland rail logistics connecting key trade corridors.',
    description:
      'Rail Freight offers a sustainable and highly efficient alternative for moving cargo across land. With lower carbon emissions and the ability to handle heavy loads over long distances, rail logistics is an ideal choice for bulk commodities, manufactured goods, and time-sensitive shipments between inland hubs.',
  },
  {
    id: 'road',
    label: 'Road Freight',
    image: '/images/trucks.jpeg',
    title: 'Flexible door-to-door delivery across cities and borders.',
    description:
      'Road Freight provides unmatched flexibility for last-mile and cross-border deliveries. Our fleet of modern vehicles and experienced drivers ensures your goods are collected and delivered on time, with real-time tracking and dedicated support throughout the journey — whether local or international.',
  },
];

function fade(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  };
}

export function Services() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === activeTab)!;

  const { ref: headRef, inView: headIn } = useInView<HTMLDivElement>();
  const { ref: cardRef, inView: cardIn } = useInView<HTMLDivElement>();

  return (
    <section className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto">
        {/* Heading + tabs */}
        <div ref={headRef}>
          <h2
            className="mb-10 text-center text-3xl leading-tight font-extrabold md:text-4xl lg:text-5xl"
            style={{ fontFamily: 'var(--font-manrope)', ...fade(headIn, 0) }}
          >
            <span className="text-red">Expertly Managing Every Step </span>
            <span className="text-navy">From Transit to Warehousing</span>
          </h2>

          <div
            className="mb-8 flex items-center justify-center gap-0 border-b border-gray-200"
            style={fade(headIn, 150)}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-3 text-sm font-semibold transition-colors md:px-8 md:text-base ${
                  activeTab === tab.id ? 'text-navy' : 'text-grey hover:text-navy'
                }`}
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="bg-red absolute bottom-0 left-0 h-0.5 w-full rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Image card */}
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-3xl"
          style={{
            transition:
              'opacity 0.8s cubic-bezier(0.22,1,0.36,1) 100ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) 100ms',
            opacity: cardIn ? 1 : 0,
            transform: cardIn ? 'scale(1)' : 'scale(0.97)',
          }}
        >
          <Image
            key={current.id}
            src={current.image}
            alt={current.label}
            width={1280}
            height={600}
            className="h-72 w-full object-cover md:h-96 lg:h-130"
            priority
          />
          <div className="bg-navy/40 absolute inset-0" />

          {/* Content panel */}
          <div className="bg-navy/80 absolute right-0 bottom-0 w-full p-6 backdrop-blur-sm md:right-6 md:bottom-6 md:w-105 md:rounded-2xl lg:w-115 lg:p-8">
            <h3
              className="mb-3 text-lg leading-snug font-bold text-white md:text-xl lg:text-2xl"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              {current.title}
            </h3>
            <p
              className="mb-6 text-sm leading-relaxed text-white/75"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              {current.description}
            </p>
            <Link
              href="/contact"
              className="text-navy inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-sm font-semibold transition-all hover:bg-white/90 hover:shadow-lg"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Get a Free Quote
              <span className="bg-navy flex h-7 w-7 items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M17.3172 10.442L11.6922 16.067C11.5749 16.1843 11.4159 16.2502 11.25 16.2502C11.0841 16.2502 10.9251 16.1843 10.8078 16.067C10.6905 15.9498 10.6247 15.7907 10.6247 15.6249C10.6247 15.459 10.6905 15.2999 10.8078 15.1827L15.3664 10.6249H3.125C2.95924 10.6249 2.80027 10.559 2.68306 10.4418C2.56585 10.3246 2.5 10.1656 2.5 9.99986C2.5 9.8341 2.56585 9.67513 2.68306 9.55792C2.80027 9.44071 2.95924 9.37486 3.125 9.37486H15.3664L10.8078 4.81705C10.6905 4.69977 10.6247 4.54071 10.6247 4.37486C10.6247 4.20901 10.6905 4.04995 10.8078 3.93267C10.9251 3.8154 11.0841 3.74951 11.25 3.74951C11.4159 3.74951 11.5749 3.8154 11.6922 3.93267L17.3172 9.55767C17.3753 9.61572 17.4214 9.68465 17.4529 9.76052C17.4843 9.8364 17.5005 9.91772 17.5005 9.99986C17.5005 10.082 17.4843 10.1633 17.4529 10.2392C17.4214 10.3151 17.3753 10.384 17.3172 10.442Z"
                    fill="white"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
