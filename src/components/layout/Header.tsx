'use client';

import Image from 'next/image';
import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Contact Us', href: '#contact' },
];

function Logo() {
  return (
    <a href="#home" className="flex items-center">
      <Image
        src="/images/logo.png"
        alt="Athi Transporters"
        width={160}
        height={60}
        className="h-12 w-auto object-contain"
      />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-navy hover:text-red text-sm font-semibold transition-colors"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden rounded px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 lg:block"
          style={{ background: 'var(--color-navy)', fontFamily: 'var(--font-manrope)' }}
        >
          GET A QUOTE
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="relative flex h-8 w-8 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`bg-navy block h-0.5 w-6 rounded transition-all duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span
            className={`bg-navy block h-0.5 w-6 rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`bg-navy block h-0.5 w-6 rounded transition-all duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden border-t border-gray-100 transition-all duration-300 ease-in-out lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 bg-white px-4 py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-navy hover:text-red rounded-lg px-4 py-3 text-sm font-semibold transition-colors hover:bg-gray-50"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded px-5 py-3 text-center text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: 'var(--color-navy)', fontFamily: 'var(--font-manrope)' }}
          >
            GET A QUOTE
          </a>
        </nav>
      </div>
    </header>
  );
}
