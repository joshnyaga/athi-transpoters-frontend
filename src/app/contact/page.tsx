'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/hooks';

/* ── animation helpers ──────────────────────────────────── */
function fadeUp(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  };
}
function fadeLeft(inView: boolean, delay = 0): React.CSSProperties {
  return {
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateX(0)' : 'translateX(40px)',
  };
}

/* ── FAQ data ───────────────────────────────────────────── */
const faqs = [
  {
    q: 'How long does it take to respond to my request for a logistics inquiry?',
    a: 'Our team typically responds within 2–4 business hours. For urgent shipments, we offer priority handling and same-day responses.',
  },
  {
    q: 'What information should I have ready when contacting Athi Transporters?',
    a: 'It helps to have your shipment details ready — origin, destination, cargo type, weight/dimensions, and preferred timeline. The more detail you share, the faster we can tailor a solution.',
  },
  {
    q: 'Does Athi Transporters provide international logistics management?',
    a: 'Yes. We operate across all major global trade routes covering air, sea, rail, and road freight with customs clearance support in over 50 countries.',
  },
  {
    q: 'Can I track my shipment after contacting Athi Transporters?',
    a: 'Absolutely. Once your shipment is booked you will receive a tracking ID and access to our real-time tracking portal for end-to-end visibility.',
  },
];

/* ── Contact info items ─────────────────────────────────── */
const contactItems = [
  {
    label: 'Phone',
    value: '+1 (555) 123-4567',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l1.27-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'info@logix.com',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'Address',
    value: '123 Business Ave, Suite 100, New York, NY 07097',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

/* ── FAQ Item component ─────────────────────────────────── */
function FaqItem({
  q,
  a,
  index,
  inView,
}: {
  q: string;
  a: string;
  index: number;
  inView: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200" style={fadeUp(inView, index * 100)}>
      <button
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span
          className="text-navy text-sm font-semibold md:text-base"
          style={{ fontFamily: 'var(--font-manrope)' }}
        >
          {q}
        </span>
        <span
          className={`border-navy/20 text-navy flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 4v12M4 10h12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-40 pb-5' : 'max-h-0'}`}
      >
        <p
          className="text-grey text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-plus-jakarta)' }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────── */
export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const { ref: heroRef, inView: heroIn } = useInView<HTMLDivElement>();
  const { ref: connectRef, inView: connectIn } = useInView<HTMLDivElement>();
  const { ref: formRef, inView: formIn } = useInView<HTMLDivElement>();
  const { ref: mapRef, inView: mapIn } = useInView<HTMLDivElement>();
  const { ref: faqRef, inView: faqIn } = useInView<HTMLDivElement>();
  const { ref: ctaRef, inView: ctaIn } = useInView<HTMLDivElement>();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  }

  return (
    <div className="space-y-0">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-72 overflow-hidden rounded-3xl md:min-h-80 lg:min-h-96">
        <Image
          src="/images/cover-page.jpeg"
          alt="Contact hero"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="bg-navy/75 absolute inset-0" />
        <div ref={heroRef} className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-8 md:px-14">
            <div style={fadeUp(heroIn, 100)}>
              <p
                className="mb-3 text-xs font-semibold tracking-widest text-white/60 uppercase"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Get in touch
              </p>
              <h1
                className="text-3xl leading-tight font-extrabold text-white md:text-4xl lg:text-5xl"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Get in Touch
              </h1>
              <p
                className="mt-3 max-w-sm text-sm leading-relaxed text-white/65"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                Have a question or need a quote? Our team is ready to help you find the right
                logistics solution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Connect + Form ───────────────────────────────── */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left — contact info */}
            <div ref={connectRef} className="space-y-8">
              <div>
                <div className="mb-4 flex items-center gap-2" style={fadeUp(connectIn, 0)}>
                  <span className="bg-red h-2.5 w-2.5 rounded-full" />
                  <span
                    className="text-navy text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Contact Info
                  </span>
                </div>
                <h2
                  className="text-navy text-2xl leading-snug font-extrabold md:text-3xl lg:text-4xl"
                  style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(connectIn, 120) }}
                >
                  Connect with Us Today and We&apos;ll Help Your Business
                </h2>
                <p
                  className="text-grey mt-4 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-plus-jakarta)', ...fadeUp(connectIn, 220) }}
                >
                  Reach out and let us know how we can support your logistics goals. Our dedicated
                  team is available to provide expert guidance tailored to your needs.
                </p>
              </div>

              <div className="space-y-4">
                {contactItems.map((item, i) => (
                  <div
                    key={item.label}
                    className="bg-light-grey flex items-start gap-4 rounded-2xl px-5 py-4"
                    style={fadeUp(connectIn, 320 + i * 100)}
                  >
                    <div className="bg-red/10 text-red flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      {item.icon}
                    </div>
                    <div>
                      <p
                        className="text-grey text-xs font-semibold tracking-widest uppercase"
                        style={{ fontFamily: 'var(--font-manrope)' }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-navy text-sm font-medium"
                        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div ref={formRef}>
              <div className="bg-light-grey rounded-3xl p-7 md:p-10" style={fadeLeft(formIn, 100)}>
                <p
                  className="text-grey mb-6 text-sm"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  Please fill out the form below, and our team will get back to you promptly.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        className="text-navy text-xs font-semibold"
                        style={{ fontFamily: 'var(--font-manrope)' }}
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                        placeholder="John"
                        required
                        className="text-navy placeholder:text-grey/50 focus:border-navy/40 focus:ring-navy/10 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        className="text-navy text-xs font-semibold"
                        style={{ fontFamily: 'var(--font-manrope)' }}
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                        placeholder="Doe"
                        required
                        className="text-navy placeholder:text-grey/50 focus:border-navy/40 focus:ring-navy/10 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-navy text-xs font-semibold"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="john@company.com"
                      required
                      className="text-navy placeholder:text-grey/50 focus:border-navy/40 focus:ring-navy/10 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-navy text-xs font-semibold"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                      className="text-navy placeholder:text-grey/50 focus:border-navy/40 focus:ring-navy/10 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-navy text-xs font-semibold"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your logistics needs..."
                      rows={4}
                      required
                      className="text-navy placeholder:text-grey/50 focus:border-navy/40 focus:ring-navy/10 w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-navy hover:bg-navy/90 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all hover:shadow-lg"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Map + Location ───────────────────────────────── */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="container mx-auto">
          <div ref={mapRef} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Map */}
            <div className="overflow-hidden rounded-3xl shadow-lg" style={fadeUp(mapIn, 0)}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059445135!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1680000000000"
                width="100%"
                height="340"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Athi Transporters Office Location"
              />
            </div>

            {/* Text */}
            <div className="space-y-5" style={fadeUp(mapIn, 180)}>
              <div className="flex items-center gap-2">
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Location
                </span>
              </div>
              <h2
                className="text-navy text-2xl leading-snug font-extrabold md:text-3xl"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Conveniently Located for Easy Access to All Major Logistics Routes
              </h2>
              <p
                className="text-grey text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                Our headquarters is strategically positioned near major transport hubs, seaports,
                and rail terminals — ensuring fast coordination and minimal transit times for your
                shipments.
              </p>
              <div className="bg-light-grey flex items-start gap-3 rounded-2xl px-5 py-4">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-red mt-0.5 shrink-0"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-navy text-sm" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  123 Business Ave, Suite 100, New York, NY 07097
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="container mx-auto">
          <div ref={faqRef} className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2" style={fadeUp(faqIn, 0)}>
                <span className="bg-red h-2.5 w-2.5 rounded-full" />
                <span
                  className="text-navy text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  FAQ
                </span>
              </div>
              <h2
                className="text-navy text-2xl font-extrabold md:text-3xl lg:text-4xl"
                style={{ fontFamily: 'var(--font-manrope)', ...fadeUp(faqIn, 120) }}
              >
                Common Questions About
                <br />
                <span className="text-red">Our Services</span>
              </h2>
            </div>

            <div className="divide-y-0">
              {faqs.map((item, i) => (
                <FaqItem key={i} q={item.q} a={item.a} index={i} inView={faqIn} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────── */}
      <section className="pb-8 md:pb-12">
        <div className="container mx-auto">
          <div
            ref={ctaRef}
            className="relative overflow-hidden rounded-3xl"
            style={{
              transition:
                'opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)',
              opacity: ctaIn ? 1 : 0,
              transform: ctaIn ? 'scale(1)' : 'scale(0.97)',
            }}
          >
            <Image
              src="/images/cover-page.jpeg"
              alt="CTA"
              fill
              className="object-cover object-center"
            />
            <div className="bg-navy/80 absolute inset-0" />
            <div className="relative flex flex-col items-start justify-between gap-6 px-8 py-12 md:flex-row md:items-center md:px-14 md:py-14">
              <div className="max-w-lg space-y-3" style={fadeUp(ctaIn, 200)}>
                <h2
                  className="text-2xl leading-tight font-extrabold text-white md:text-3xl"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Contact us to discuss how our services can support your business and streamline
                  your logistics needs
                </h2>
              </div>
              <div style={fadeUp(ctaIn, 380)}>
                <Link
                  href="/services"
                  className="text-navy inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold transition-all hover:bg-white/90 hover:shadow-lg"
                  style={{ fontFamily: 'var(--font-manrope)' }}
                >
                  Our Services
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
