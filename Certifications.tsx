'use client';

import React, { useState } from 'react';
import { Award, FileText, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CertificateModal } from './CertificateModal';

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  pdfUrl: string;
  tag?: string;
}

const certifications: CertificationItem[] = [
  {
    title: 'PyTorch for Deep Learning Bootcamp',
    issuer: 'Andrei Neagoie & Daniel Bourke (Udemy)',
    date: 'Sept 2026',
    pdfUrl: '/certs/pytorch.pdf',
    tag: 'Deep Learning',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Andrew Ng (Stanford / DeepLearning.AI)',
    date: 'Jan 2025',
    pdfUrl: '/certs/andrew-ng-ml.pdf',
    tag: 'Machine Learning',
  },
  {
    title: 'Complete Generative AI Course With Langchain and Huggingface',
    issuer: 'Krish Naik (Udemy)',
    date: 'Mar 2025',
    pdfUrl: '/certs/gen-ai.pdf',
    tag: 'Generative AI',
  },
  {
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    issuer: 'Dr. Angela Yu (Udemy)',
    date: 'Mar 2025',
    pdfUrl: '/certs/100-days-python.pdf',
    tag: 'Python Engineering',
  },
  {
    title: 'Complete Data Science, Machine Learning, DL, NLP Bootcamp',
    issuer: 'Krish Naik (Udemy)',
    date: 'Mar 2025',
    pdfUrl: '/certs/data-science.pdf',
    tag: 'Data Science & NLP',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    date: 'Feb 2025',
    pdfUrl: '/certs/hp-analytics.pdf',
    tag: 'Analytics',
  },
];

export interface CertificationsProps {
  onOpenCertificate?: (title: string, pdfUrl: string, subtitle?: string) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onOpenCertificate }) => {
  const [internalModal, setInternalModal] = useState<{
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

  const handleClick = (cert: CertificationItem) => {
    if (onOpenCertificate) {
      onOpenCertificate(cert.title, cert.pdfUrl, `${cert.issuer} · ${cert.date}`);
    } else {
      setInternalModal({
        isOpen: true,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date}`,
        pdfUrl: cert.pdfUrl,
      });
    }
  };

  return (
    <section id="certifications" className="scroll-mt-28">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 block mb-2">
            04 / Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Certifications &amp; Specializations
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500 tracking-wider">
          6 Verified Records
        </span>
      </div>

      {/* Grid of Minimalist Black Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            role="button"
            tabIndex={0}
            onClick={() => handleClick(cert)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(cert);
              }
            }}
            className="group relative p-6 sm:p-7 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:bg-white/[0.05] hover:border-white/25 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <div>
              {/* Card Top: Tag & Date */}
              <div className="flex items-center justify-between gap-2 mb-4">
                {cert.tag ? (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/10">
                    {cert.tag}
                  </span>
                ) : (
                  <span />
                )}
                <span className="font-mono text-xs text-zinc-500">
                  {cert.date}
                </span>
              </div>

              {/* Course Title */}
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-zinc-100 transition-colors leading-snug mb-3">
                {cert.title}
              </h3>

              {/* Instructor / Issuer */}
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                {cert.issuer}
              </p>
            </div>

            {/* Card Bottom: Click Action Indicator */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                <span>View Certificate</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {/* Standalone fallback modal if not controlled by parent */}
      {!onOpenCertificate && (
        <CertificateModal
          isOpen={internalModal.isOpen}
          onClose={() => setInternalModal((prev) => ({ ...prev, isOpen: false }))}
          title={internalModal.title}
          subtitle={internalModal.subtitle}
          pdfUrl={internalModal.pdfUrl}
        />
      )}
    </section>
  );
};

export default Certifications;
