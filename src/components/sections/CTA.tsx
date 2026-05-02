'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/hooks';

export function CTA() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-3xl"
          style={{
            transition:
              'opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)',
            opacity: inView ? 1 : 0,
            transform: inView ? 'scale(1)' : 'scale(0.97)',
          }}
        >
          {/* Background image */}
          <Image
            src="/images/cover-page.jpeg"
            alt="Logistics operations"
            fill
            className="object-cover object-center"
          />

          {/* Navy overlay */}
          <div className="bg-navy/75 absolute inset-0" />

          {/* Content */}
          <div className="relative flex flex-col items-start justify-between gap-6 px-8 py-12 md:flex-row md:items-center md:px-14 md:py-14">
            {/* Text */}
            <div
              className="max-w-lg space-y-3"
              style={{
                transition:
                  'opacity 0.7s cubic-bezier(0.22,1,0.36,1) 200ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) 200ms',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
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

            {/* CTA button */}
            <div
              style={{
                transition:
                  'opacity 0.7s cubic-bezier(0.22,1,0.36,1) 380ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) 380ms',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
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
  );
}
