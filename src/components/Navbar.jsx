'use client';
import { useState } from 'react';
import Link from 'next/link';

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/insights', label: 'Insights' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop — bottom center glassmorphic bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] hidden md:flex items-center gap-1 px-2 py-2 rounded-full bg-dark/70 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
        {/* Home icon */}
        <Link
          href="/"
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors duration-200"
          aria-label="Home"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fafaf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </Link>

        <div className="w-px h-5 bg-white/15 mx-1" />

        {/* Nav links */}
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 text-[14px] font-medium text-cream/80 hover:text-cream rounded-full hover:bg-white/10 transition-all duration-200 whitespace-nowrap"
          >
            {link.label}
          </Link>
        ))}

        <div className="w-px h-5 bg-white/15 mx-1" />

        {/* CTA */}
        <a
          href="https://wa.me/919876512340?text=Hi%20Vikram%2C%20I%E2%80%99m%20interested%20in%20a%20consultation"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 text-[14px] font-semibold text-white bg-accent rounded-full hover:bg-accent-light transition-colors duration-200 whitespace-nowrap"
        >
          Book Consultation
        </a>
      </nav>

      {/* Mobile — bottom center glassmorphic pill (hamburger) */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] md:hidden">
        <div className="flex items-center gap-1 px-2 py-2 rounded-full bg-dark/70 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <Link
            href="/"
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Home"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fafaf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-[4px]">
              <span className={`block w-[18px] h-[2px] bg-cream transition-all duration-300 ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
              <span className={`block w-[18px] h-[2px] bg-cream transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-[18px] h-[2px] bg-cream transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
            </div>
          </button>

          <a
            href="https://wa.me/919876512340?text=Hi%20Vikram%2C%20I%E2%80%99m%20interested%20in%20a%20consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-[13px] font-semibold text-white bg-accent rounded-full hover:bg-accent-light transition-colors whitespace-nowrap"
          >
            Book
          </a>
        </div>

        {/* Mobile expanded menu */}
        {open && (
          <div className="mt-2 px-5 py-4 rounded-[20px] bg-dark/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2.5 text-[15px] font-medium text-cream/80 hover:text-cream rounded-xl hover:bg-white/10 transition-all duration-200"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
