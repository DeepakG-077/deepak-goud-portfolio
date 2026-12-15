'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#forensics', label: 'Forensics' },
  { href: '#projects', label: 'Projects' },
  { href: '#web-dev', label: 'Web Dev' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function scramble(target: string, element: HTMLElement) {
  let iteration = 0;
  const interval = setInterval(() => {
    element.innerText = target
      .split('')
      .map((letter, index) => {
        if (index < iteration) return letter;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      })
      .join('');
    if (iteration >= target.length) clearInterval(interval);
    iteration += 1 / 3;
  }, 30);
}

export default function Navbar() {
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState('#about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-10% 0% -60% 0%' }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.href.replace('#', ''));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    linksRef.current.forEach((el) => {
      if (!el) return;
      el.addEventListener('mouseenter', () => scramble(el.textContent ?? '', el));
    });
    return () => {
      linksRef.current.forEach((el) => {
        if (!el) return;
        el.removeEventListener('mouseenter', () => {});
      });
    };
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#050505]/60 backdrop-blur-2xl border-b border-[#1a1c1e]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="#home" className="group flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0B0C0E] border border-[#D4A373]/50 flex items-center justify-center group-hover:border-[#D4A373] group-hover:shadow-[0_0_12px_rgba(212,163,115,0.2)] transition-all">
            <svg
              width="20"
              height="20"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="DG Monogram"
            >
              <path
                d="M6 7H12.5C16.6421 7 20 10.3579 20 14.5V17.5C20 21.6421 16.6421 25 12.5 25H6V7Z"
                stroke="#D4A373"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M26 11.5C24.8 9.2 22.4 7.8 19.7 7.8C15.7 7.8 12.5 11.1 12.5 15.2V16.8C12.5 20.9 15.7 24.2 19.7 24.2C23.5 24.2 26.2 21.6 26.2 17.8V16.2H20.5"
                stroke="#F3F1ED"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-display text-xl font-bold tracking-tight">Deepak<span className="text-[#D4A373]">.Goud</span></span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-[11px] font-mono uppercase tracking-[0.14em]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-[#8A8D93] hover:text-[#F3F1ED] transition-colors ${isActive ? 'nav-active' : ''}`}
                ref={(el) => { linksRef.current[NAV_LINKS.indexOf(link)] = el; }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Resume CTA */}
        <Link
          href="/resume.pdf"
          className="flex items-center gap-2 px-5 py-2 rounded-full border border-[#1a1c1e] text-[11px] font-mono uppercase tracking-[0.14em] hover:bg-[#1a1c1e] transition-all"
        >
          <span>Resume</span>
          <span className="w-1 h-1 bg-[#D4A373] rounded-full"></span>
        </Link>
      </div>
    </nav>
  );
}
