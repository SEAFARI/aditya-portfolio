'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Menu, X, FileText } from 'lucide-react';

export interface NavbarProps {
  className?: string;
  cvUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  className = '',
  cvUrl = '/Aditya_Kothari_Resume.pdf',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 24) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Background', href: '#background' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/80 py-3.5 sm:py-4'
          : 'bg-transparent border-b border-transparent py-5 sm:py-6'
      } ${className}`}
    >
      <div className="max-w-[1700px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 flex items-center justify-between">
        
        {/* Left Side: Circular Logo with initials "AK" */}
        <a
          href="#"
          className="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
          aria-label="Aditya Kothari Portfolio Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs sm:text-sm tracking-wider text-white bg-white/[0.04] backdrop-blur-md group-hover:border-white group-hover:bg-white/[0.1] transition-all duration-300">
            AK
          </div>
          <span className="hidden sm:inline-block text-xs uppercase tracking-[0.2em] font-mono text-zinc-400 group-hover:text-white transition-colors duration-200">
            Aditya Kothari
          </span>
        </a>

        {/* Center: Minimalist Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-8 lg:gap-10"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs sm:text-sm font-medium tracking-wide text-zinc-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:text-white focus-visible:underline"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Side: Two Pill-Shaped Buttons ("Get in touch" & "View Resume") */}
        <div className="hidden sm:flex items-center gap-3 sm:gap-4">
          
          {/* Button 1: "Get in touch" with envelope icon */}
          <a
            href="mailto:adityakothari987@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium text-white border border-white/20 bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.1] hover:border-white/40 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Mail className="w-3.5 h-3.5 text-zinc-300" />
            <span>Get in touch</span>
          </a>

          {/* Button 2: "View Resume" with solid white background and black text */}
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <FileText className="w-3.5 h-3.5 text-black" />
            <span>View Resume</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 animate-fadeIn">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-zinc-300 hover:text-white tracking-wide transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              href="mailto:adityakothari987@gmail.com"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-sm font-medium text-white border border-white/20 bg-white/[0.04]"
            >
              <Mail className="w-4 h-4 text-zinc-300" />
              <span>Get in touch</span>
            </a>

            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200"
            >
              <FileText className="w-4 h-4 text-black" />
              <span>View Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
