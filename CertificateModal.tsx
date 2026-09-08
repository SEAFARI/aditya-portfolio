'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, FileText } from 'lucide-react';

export interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  pdfUrl: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  pdfUrl,
}) => {
  // Close modal on Escape key press and manage body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop with backdrop-blur-md and dimming */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-5xl h-[88vh] bg-[#070707] border border-white/10 rounded-2xl shadow-2xl shadow-black flex flex-col overflow-hidden z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-3 min-w-0 pr-4">
                <div className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-zinc-300" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="modal-title"
                    className="text-sm sm:text-base font-semibold text-white truncate tracking-tight"
                  >
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-zinc-400 font-mono truncate">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Action controls */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-zinc-300 border border-white/15 hover:border-white hover:text-white hover:bg-white/[0.06] transition-all"
                  title="Open PDF in new tab"
                >
                  <span>Open raw</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={pdfUrl}
                  download
                  className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="Download Certificate"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: PDF Preview */}
            <div className="relative flex-1 w-full bg-[#020202] overflow-hidden flex flex-col items-center justify-center">
              <iframe
                src={`${pdfUrl}#toolbar=1&navpanes=0`}
                className="w-full h-full border-0"
                title={`Certificate: ${title}`}
              />
              <noscript>
                <div className="p-8 text-center">
                  <p className="text-zinc-400 text-sm mb-4">
                    PDF preview requires JavaScript.
                  </p>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white text-black text-xs font-semibold rounded-full"
                  >
                    Download Certificate
                  </a>
                </div>
              </noscript>
            </div>

            {/* Modal Footer Note */}
            <div className="px-5 py-2.5 border-t border-white/5 bg-black/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>Verified Credential Record</span>
              <span className="truncate max-w-[280px]">{pdfUrl}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
