'use client';

import React, { useState } from 'react';
import { ParticleDNA } from './ParticleDNA';
import { Navbar } from './Navbar';
import { HeroText } from './HeroText';
import { Research } from './Research';
import { Projects } from './Projects';
import { Background } from './Background';
import { Certifications } from './Certifications';
import { CertificateModal } from './CertificateModal';
import { ArrowUpRight } from 'lucide-react';

export interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    pdfUrl: string;
  }>({
    isOpen: false,
    title: '',
    subtitle: '',
    pdfUrl: '',
  });

  const handleOpenCertificate = (title: string, pdfUrl: string, subtitle?: string) => {
    setModalState({
      isOpen: true,
      title,
      subtitle,
      pdfUrl,
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="relative min-h-screen bg-[#000000] text-white selection:bg-white/20 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* -------------------------------------------------------------------- */}
      {/* 1. Fixed 3D Particle Canvas Background                                */}
      {/* -------------------------------------------------------------------- */}
      <ParticleDNA />

      {/* -------------------------------------------------------------------- */}
      {/* 2. Top Navigation Bar                                                */}
      {/* -------------------------------------------------------------------- */}
      <Navbar cvUrl="/Aditya_Kothari_Resume.pdf" />

      {/* -------------------------------------------------------------------- */}
      {/* 3. Hero Section with Centerpiece 3D Canvas Clearance                 */}
      {/* -------------------------------------------------------------------- */}
      <section
        id="hero"
        className="relative w-full min-h-screen flex items-center justify-center"
      >
        <HeroText />
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 4. Portfolio Content Sections (Starfield dissolves into background)  */}
      {/* -------------------------------------------------------------------- */}
      <main className="relative z-20 max-w-[1200px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 space-y-36 pb-32">
        
        {/* Projects Section (Featured Systems with Image Hover Zoom & Tags) */}
        <Projects />

        {/* Research Section (Experience, Published Papers & Additional Manuscripts) */}
        <Research onOpenCertificate={handleOpenCertificate} />

        {/* Background Section (Education, Technical Stack & Honours/Awards) */}
        <Background />

        {/* Certifications Section (Interactive Minimalist Black Card Grid) */}
        <Certifications onOpenCertificate={handleOpenCertificate} />

        {/* Contact Section & Footer */}
        <footer id="contact" className="border-t border-white/10 pt-20 text-center scroll-mt-28">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500 block mb-3">
            Inquiries &amp; Synergies
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Let&apos;s build together.
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto mb-10 text-sm sm:text-base leading-relaxed">
            Open to software engineering internships, backend &amp; database engineering, and applied ML roles.
          </p>

          <a
            href="mailto:adityakothari987@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all duration-200 shadow-xl mb-14"
          >
            <span>Say hello</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <div className="flex flex-wrap justify-center items-center gap-8 font-mono text-xs text-zinc-400 mb-16">
            <a
              href="mailto:adityakothari987@gmail.com"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              adityakothari987@gmail.com
            </a>
            <span className="text-zinc-700">/</span>
            <a
              href="tel:+916206681464"
              className="hover:text-white transition-colors"
            >
              +91 62066 81464
            </a>
            <span className="text-zinc-700">/</span>
            <a
              href="https://github.com/SEAFARI"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub (SEAFARI)
            </a>
          </div>

          <p className="font-mono text-[11px] text-zinc-600 tracking-wider">
            © 2026 Aditya Kothari · Software Engineering &amp; Applied ML
          </p>
        </footer>

        {children}
      </main>

      {/* Centered Modal with Framer Motion and backdrop-blur-md */}
      <CertificateModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        title={modalState.title}
        subtitle={modalState.subtitle}
        pdfUrl={modalState.pdfUrl}
      />
    </div>
  );
};

export default Layout;
