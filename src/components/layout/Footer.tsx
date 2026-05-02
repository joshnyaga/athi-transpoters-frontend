'use client';

import Link from 'next/link';
import { useState } from 'react';

const company = [
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'About us', href: '/about' },
  { label: 'Careers', href: '/careers' },
];

const support = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Our Services', href: '/services' },
  { label: 'Tracking', href: '/tracking' },
];

const services = [
  { label: 'Road Freight', href: '/services' },
  { label: 'Air Freight', href: '/services' },
  { label: 'Sea Freight', href: '/services' },
  { label: 'Rail Freight', href: '/services' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy w-full text-white">
      <div className="container mx-auto px-0 pt-14 pb-0">
        {/* ── Top row: Logo + tagline ── */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          {/* Logo */}
          <Link href="/" className="inline-block" aria-label="Athi Transporters home">
            <span
              className="text-5xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              ATHI <span className="text-red">TRANSPORTERS</span>
            </span>
          </Link>

          {/* Tagline */}
          <p
            className="max-w-xs text-right text-2xl leading-snug font-bold text-white md:text-3xl"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            The Future of Urban
            <br />
            Delivery Starts Here
          </p>
        </div>

        {/* ── Middle row: Newsletter + Links ── */}
        <div className="mb-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-16">
          {/* Newsletter */}
          <div className="space-y-4">
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Stay Connected
            </h3>
            <p
              className="max-w-xs text-sm leading-relaxed text-white/60"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Join our community to unlock exclusive insights and innovative solutions for all your
              logistics needs
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail('');
              }}
              className="flex items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Type your email"
                required
                className="h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder-white/40 backdrop-blur-sm transition outline-none focus:border-white/50 focus:bg-white/15"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              />
              <button
                type="submit"
                className="bg-red h-11 rounded-full px-5 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Submit
              </button>
            </form>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Company
            </h3>
            <nav className="flex flex-col gap-3">
              {company.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Support
            </h3>
            <nav className="flex flex-col gap-3">
              {support.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Services
            </h3>
            <nav className="flex flex-col gap-3">
              {services.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/15 py-6">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div className="flex items-center gap-6">
              {['Licenses', 'Changelog', 'Style Guide'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-sm text-white/50 transition-colors hover:text-white"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {item}
                </Link>
              ))}
            </div>
            <p className="text-sm text-white/50" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              &copy; {currentYear} Athi Transporters. All rights reserved | by Peterdraw.Co
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
