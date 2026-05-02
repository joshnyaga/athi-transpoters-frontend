import Link from 'next/link';
import Image from 'next/image';

const clientLogos = [
  { src: '/images/Dangote.svg', alt: 'Dangote' },
  { src: '/images/engen.jpg', alt: 'Engen' },
  { src: '/images/polytra.jpeg', alt: 'Polytra' },
  { src: '/images/reload.png', alt: 'Reload' },
  { src: '/images/steinweg.jpg', alt: 'Steinweg' },
  { src: '/images/vscargo.jpg', alt: 'VS Cargo' },
];

const highlights = [
  { number: '25+', label: 'Years Experience' },
  { number: '500+', label: 'Happy Clients' },
  { number: '99%', label: 'On-Time Delivery' },
];

function mount(delay: number): React.CSSProperties {
  return {
    animation: `fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms both`,
  };
}

function mountRight(delay: number): React.CSSProperties {
  return {
    animation: `fadeLeft 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms both`,
  };
}

export function Hero() {
  return (
    <section className="relative min-h-150 overflow-hidden rounded-2xl md:min-h-175 lg:min-h-200">
      {/* Background Image */}
      <Image
        src="/images/cover-page.jpeg"
        alt="Logistics freight delivery"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Dark overlay */}
      <div className="bg-navy/65 absolute inset-0" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container px-4">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            {/* ── Left: headline + CTA + social proof ── */}
            <div className="max-w-xl space-y-8">
              <div className="space-y-5">
                <h1
                  className="text-4xl leading-[1.1] font-extrabold text-white md:text-5xl lg:text-6xl xl:text-7xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  <span className="block" style={mount(100)}>
                    Delivering
                  </span>
                  <span className="block pl-8 md:pl-16" style={mount(250)}>
                    More Than
                  </span>
                  <span className="block pl-16 md:pl-32" style={mount(400)}>
                    Just Freight
                  </span>
                </h1>

                <p
                  className="max-w-md leading-relaxed text-white/80 md:text-lg"
                  style={{ fontFamily: 'var(--font-plus-jakarta)', ...mount(550) }}
                >
                  We prioritize reliability, precision, and strong partnerships in every shipment,
                  ensuring a seamless and efficient logistics experience from start to finish.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row" style={mount(700)}>
                <Link
                  href="/contact"
                  className="bg-red inline-flex items-center justify-between gap-3 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Get a Free Quote
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M17.3172 10.442L11.6922 16.067C11.5749 16.1843 11.4159 16.2502 11.25 16.2502C11.0841 16.2502 10.9251 16.1843 10.8078 16.067C10.6905 15.9498 10.6247 15.7907 10.6247 15.6249C10.6247 15.459 10.6905 15.2999 10.8078 15.1827L15.3664 10.6249H3.125C2.95924 10.6249 2.80027 10.559 2.68306 10.4418C2.56585 10.3246 2.5 10.1656 2.5 9.99986C2.5 9.8341 2.56585 9.67513 2.68306 9.55792C2.80027 9.44071 2.95924 9.37486 3.125 9.37486H15.3664L10.8078 4.81705C10.6905 4.69977 10.6247 4.54071 10.6247 4.37486C10.6247 4.20901 10.6905 4.04995 10.8078 3.93267C10.9251 3.8154 11.0841 3.74951 11.25 3.74951C11.4159 3.74951 11.5749 3.8154 11.6922 3.93267L17.3172 9.55767C17.3753 9.61572 17.4214 9.68465 17.4529 9.76052C17.4843 9.8364 17.5005 9.91772 17.5005 9.99986C17.5005 10.082 17.4843 10.1633 17.4529 10.2392C17.4214 10.3151 17.3753 10.384 17.3172 10.442Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </Link>
                <Link
                  href="/services"
                  className="hover:text-navy inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Learn more
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4" style={mount(850)}>
                <div className="flex -space-x-3">
                  {clientLogos.map((logo) => (
                    <div
                      key={logo.alt}
                      className="h-10 w-10 overflow-hidden rounded-full border-2 border-white/60 bg-white"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p
                    className="text-sm text-white/60"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    Trusted by
                  </p>
                  <p
                    className="text-base font-bold text-white"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    50K+ Happy Clients
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right: stats card panel (desktop only) ── */}
            <div
              className="hidden lg:flex lg:flex-col lg:gap-4 lg:self-center"
              style={mountRight(400)}
            >
              {/* Stats card */}
              <div className="w-64 space-y-5 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <p
                  className="text-xs font-semibold tracking-widest text-white/60 uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Track Record
                </p>
                {highlights.map((h, i) => (
                  <div
                    key={h.label}
                    className="flex items-center justify-between"
                    style={{
                      animation: `fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) ${600 + i * 120}ms both`,
                    }}
                  >
                    <span
                      className="text-3xl font-extrabold text-white"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      {h.number}
                    </span>
                    <span
                      className="max-w-28 text-right text-sm leading-snug text-white/70"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {h.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Service badge */}
              <div
                className="bg-red w-64 rounded-2xl px-6 py-5"
                style={{ animation: 'fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 900ms both' }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                      <rect x="9" y="11" width="14" height="10" rx="2" />
                      <circle cx="12" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      Real-time Tracking
                    </p>
                    <p
                      className="mt-1 text-xs leading-relaxed text-white/80"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      Monitor every shipment live, from pickup to final delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
