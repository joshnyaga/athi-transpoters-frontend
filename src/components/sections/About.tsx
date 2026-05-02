'use client';

import Image from 'next/image';
import { useInView } from '@/lib/hooks';

const items = [
  {
    number: '01',
    title: 'Vision',
    body: 'Our mission is to lead the global logistics industry by providing seamless, reliable, and innovative solutions that not only meet but exceed client expectations.',
  },
  {
    number: '02',
    title: 'Mission',
    body: 'Efficient supply chain by offering innovative and responsible logistics solutions that enhance operational performance, reduce costs, and foster growth in a dynamic global market.',
  },
];

function slide(
  inView: boolean,
  delay = 0,
  direction: 'up' | 'left' | 'right' = 'up'
): React.CSSProperties {
  const anim = direction === 'left' ? 'fadeLeft' : direction === 'right' ? 'fadeRight' : 'fadeUp';
  return {
    transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView
      ? 'none'
      : direction === 'right'
        ? 'translateX(-40px)'
        : direction === 'left'
          ? 'translateX(40px)'
          : 'translateY(28px)',
  };
}

export function About() {
  const { ref: leftRef, inView: leftIn } = useInView<HTMLDivElement>();
  const { ref: rightRef, inView: rightIn } = useInView<HTMLDivElement>();

  return (
    <section className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — text */}
          <div ref={leftRef} className="space-y-8">
            <div style={slide(leftIn, 0)}>
              <div className="flex items-center gap-2">
                <span className="bg-red h-3 w-3 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Athi Transporters at your service
                </span>
              </div>
            </div>

            <h2
              className="text-navy text-3xl leading-[1.15] font-extrabold md:text-4xl lg:text-5xl"
              style={{ fontFamily: 'var(--font-manrope)', ...slide(leftIn, 120) }}
            >
              We Provide <span className="text-red">End-to-end Logistics Services</span> for Timely,
              Secure Delivery.
            </h2>

            <div className="space-y-4">
              {items.map((item, i) => (
                <div
                  key={item.number}
                  className="rounded-2xl bg-gray-100 px-6 py-5"
                  style={slide(leftIn, 250 + i * 130)}
                >
                  <p
                    className="text-red text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {item.number}
                  </p>
                  <p
                    className="text-red mb-2 text-base font-bold"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-grey text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div
            ref={rightRef}
            className="flex items-center justify-center"
            style={slide(rightIn, 100, 'left')}
          >
            <div className="bg-navy relative w-full max-w-md overflow-hidden rounded-3xl">
              <Image
                src="/images/trucks.jpeg"
                alt="Athi Transporters delivery truck"
                width={600}
                height={600}
                className="h-full w-full object-cover mix-blend-luminosity"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
