'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Award, FileText, FlaskConical, Sparkles } from 'lucide-react';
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
            01 / Scholarly Output
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Research Publications
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500 tracking-wider">
          2025 — 2026
        </span>
      </div>

      <div className="space-y-16">
        {/* =================================================================== */}
        {/* Section 1: Published Papers                                         */}
        {/* =================================================================== */}
        <div className="space-y-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <Award className="w-4 h-4 text-zinc-300" />
            <span>Peer-Reviewed Conference Proceedings</span>
          </div>

          {/* Paper 1: ICMLDE 2025 */}
          <article className="group p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                    ICMLDE 2025 · Nov 2025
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
              Led the end-to-end data cleaning, statistical analysis, and model training for a gallstone-prediction pipeline, keeping the model's clinical reasoning transparent and explainable through SHAP/XAI interpretability tools.
            </p>
          </article>

          {/* Paper 2: WCCST 2026 */}
          <article className="group p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/25 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                    WCCST 2026 · Mar 2026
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
              Conducted comprehensive comparative analysis of existing cardiovascular-detection benchmarks and structured the team's hybrid deep learning findings into publication-grade technical documentation.
            </p>
          </article>
        </div>

        {/* =================================================================== */}
        {/* Section 2: Ongoing Research (Works in Progress)                     */}
        {/* =================================================================== */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
              <FlaskConical className="w-4 h-4 text-zinc-300" />
              <span>Ongoing Research</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Entry 1: Parkinson's Disease */}
            <div className="p-6 sm:p-7 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-end gap-2 mb-3">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    In Progress
                  </span>
                </div>
                <div className="mb-2">
                  <h4 className="text-lg font-bold text-white leading-snug">
                    Deep Learning for Parkinson's Disease Diagnosis
                  </h4>
                  <span className="text-xs text-zinc-400 font-medium font-mono">
                    Lead author
                  </span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  2D-CNN and Vision Transformers for early-stage diagnosis from biomedical imaging and biomarker sequence data.
                </p>
              </div>
            </div>

            {/* Entry 2: New JTSE Paper Addition */}
            <div className="p-6 sm:p-7 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-end gap-2 mb-3">
                  <span className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-blue-400 italic [text-shadow:0_0_12px_rgba(96,165,250,0.8)]">
                      Submitted
                    </span>
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2 leading-snug">
                  A Deep Learning Ensemble for Multi-Stage Heart Disease Prediction
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Co-author · Submitted to Journal of Transactions in Systems Engineering (JTSE).
                </p>
              </div>
            </div>
          </div>

          {/* Lab Research Appointment Note */}
          <div className="p-5 sm:p-6 rounded-xl border border-white/10 bg-white/[0.02] flex items-start gap-4 mt-6">
            <div className="w-2 h-2 rounded-full bg-white mt-2 shrink-0 animate-ping" />
            <div className="text-sm text-zinc-400 leading-relaxed">
              <span className="text-zinc-400 font-mono text-xs uppercase tracking-wider block mb-1">
                Research Assistant
              </span>
              <p className="text-white font-semibold text-base mb-1">
                Research Assistant in Machine Learning &amp; Computational Biology
              </p>
              <p className="text-zinc-400 italic text-xs font-mono mb-2">
                Vidyalankar Institute of Technology (VIT) | Under Asst. Prof. Amit Aylani | July 2025 – Present
              </p>
              <p className="text-zinc-300 text-sm">
                Collaborating internationally to engineer deep learning architectures and explainable AI models for the analysis of high-dimensional clinical datasets.
              </p>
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
