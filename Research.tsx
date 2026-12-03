'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Award, Briefcase, FileText, FlaskConical } from 'lucide-react';
import { CertificateModal } from './CertificateModal';

export interface ResearchProps {
  onOpenCertificate?: (title: string, pdfUrl: string, subtitle?: string) => void;
}

export const Research: React.FC<ResearchProps> = ({ onOpenCertificate }) => {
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

  const handleOpenCertificate = (title: string, pdfUrl: string, subtitle?: string) => {
    if (onOpenCertificate) {
      onOpenCertificate(title, pdfUrl, subtitle);
    } else {
      setInternalModal({
        isOpen: true,
        title,
        subtitle,
        pdfUrl,
      });
    }
  };

  const handleCloseInternalModal = () => {
    setInternalModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <section id="research" className="scroll-mt-28">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-white/10 pb-6 mb-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 block mb-2">
            02 / Experience &amp; Publications
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience &amp; Publications
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500 tracking-wider">
          2025 — 2026
        </span>
      </div>

      <div className="space-y-14">
        {/* =================================================================== */}
        {/* Section 1: Experience                                               */}
        {/* =================================================================== */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <Briefcase className="w-4 h-4 text-zinc-300" />
            <span>Work &amp; Research Experience</span>
          </div>

          <article className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 transition-all duration-300 flex items-start gap-4">
            <div className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0 animate-pulse" />
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Research Assistant - Data Science &amp; Machine Learning
              </h3>
              <p className="text-zinc-400 font-mono text-xs">
                Vidyalankar Institute of Technology (VIT) | Under Asst. Prof. Amit Aylani | Remote · July 2025 – Present
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl pt-1">
                Curate and preprocess high-dimensional clinical datasets, develop interpretable ML models using explainable AI methods, and collaborate with international researchers to deliver 2 peer-reviewed publications (Elsevier, IEEE).
              </p>
            </div>
          </article>
        </div>

        {/* =================================================================== */}
        {/* Section 2: Published Papers                                         */}
        {/* =================================================================== */}
        <div className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <Award className="w-4 h-4 text-zinc-300" />
            <span>Peer-Reviewed Publications</span>
          </div>

          {/* Paper 1: ICMLDE 2025 */}
          <article className="group p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                    ICMLDE 2025 · Elsevier · Nov 2025
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    Lead Author · Lead Oral Presenter
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                  An Interpretable Machine Learning Framework for Gallstone Disease Prediction using XGBoost and Explainable AI
                </h3>
              </div>

              {/* Action Buttons: ScienceDirect & View Presentation Certificate */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start mt-2 md:mt-0">
                <a
                  href="https://doi.org/10.1016/j.procs.2026.06.315"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white border border-white/20 px-3.5 py-2 rounded-full hover:bg-white hover:text-black transition-all"
                >
                  <span>ScienceDirect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenCertificate(
                      'ICMLDE 2025 Oral Presentation Certificate',
                      '/certs/icmlde.pdf',
                      'International Conference on Machine Learning & Data Engineering'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.04] border border-white/15 px-3.5 py-2 rounded-full hover:border-white hover:text-white hover:bg-white/[0.1] transition-all"
                >
                  <FileText className="w-3.5 h-3.5 text-zinc-300" />
                  <span>View Presentation Certificate</span>
                </button>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
              Led data cleaning, statistical feature analysis, and XGBoost model training (85.9% accuracy), applying SHAP and LIME explainability frameworks for global and local model interpretability.
            </p>
          </article>

          {/* Paper 2: WCCST 2026 */}
          <article className="group p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                    WCCST 2026 · IEEE Xplore · Mar 2026
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    Co-Author · Lead Oral Presenter
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                  Detection and Classification of Cardiovascular Disease Using an Efficient Hybrid Deep Learning Architecture
                </h3>
              </div>

              {/* Action Buttons: IEEE Xplore & View Presentation Certificate */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start mt-2 md:mt-0">
                <a
                  href="https://ieeexplore.ieee.org/document/11495959"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white border border-white/20 px-3.5 py-2 rounded-full hover:bg-white hover:text-black transition-all"
                >
                  <span>IEEE Xplore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenCertificate(
                      'WCCST 2026 Oral Presentation Certificate',
                      '/certs/wccst.pdf',
                      'World Conference on Communication & Science Technology'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.04] border border-white/15 px-3.5 py-2 rounded-full hover:border-white hover:text-white hover:bg-white/[0.1] transition-all"
                >
                  <FileText className="w-3.5 h-3.5 text-zinc-300" />
                  <span>View Presentation Certificate</span>
                </button>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
              Contributed to hybrid deep learning model training and optimization, conducted comparative benchmark analysis, and structured empirical results into the published IEEE Xplore manuscript.
            </p>
          </article>
        </div>

        {/* =================================================================== */}
        {/* Section 3: Ongoing & Submitted Manuscripts (Compact)                */}
        {/* =================================================================== */}
        <div className="pt-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4">
            <FlaskConical className="w-3.5 h-3.5 text-zinc-400" />
            <span>Additional Manuscripts</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Lead Author
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  In Progress
                </span>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">
                Deep Learning for Parkinson&apos;s Disease Diagnosis
              </h4>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Co-Author · JTSE
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-blue-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Submitted
                </span>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">
                A Deep Learning Ensemble for Multi-Stage Heart Disease Prediction
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Standalone fallback modal if not controlled by parent */}
      {!onOpenCertificate && (
        <CertificateModal
          isOpen={internalModal.isOpen}
          onClose={handleCloseInternalModal}
          title={internalModal.title}
          subtitle={internalModal.subtitle}
          pdfUrl={internalModal.pdfUrl}
        />
      )}
    </section>
  );
};

export default Research;
