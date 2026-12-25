import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, FileText, FolderOpen, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolioConfig';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  folderUrl: string;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  folderUrl,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  const targetUrl = certificate?.localFile || certificate?.url || folderUrl;
  const isPdf = Boolean(certificate?.localFile?.toLowerCase().endsWith('.pdf'));

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5">
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="font-mono-tech rounded-full bg-[#FDF2F2] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C62828]">
                    {certificate.issuer}
                  </span>
                  <span className="text-xs text-[#666666]">
                    {certificate.category}
                  </span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="font-display text-lg font-bold text-[#171717] sm:text-xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-[#666666] transition-colors hover:border-[#C62828]/40 hover:text-[#C62828]"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-6">
              {certificate.localFile ? (
                isPdf ? (
                  <iframe
                    src={certificate.localFile}
                    title={certificate.title}
                    className="h-[460px] w-full rounded-2xl border border-neutral-200 bg-[#F8F8F8]"
                  />
                ) : (
                  <img
                    src={certificate.localFile}
                    alt={certificate.title}
                    className="max-h-[460px] w-full rounded-2xl border border-neutral-200 object-contain bg-[#F8F8F8]"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#C62828]/30 bg-[#F8F8F8] px-6 py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#C62828]">
                    <FileText className="h-8 w-8" />
                  </div>
                  <p className="font-display text-base font-semibold text-[#171717]">
                    Hosted in Verified Google Drive Folder
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#666666]">
                    This credential is stored in Kavin&apos;s Google Drive certificate
                    folder so recruiters can open and verify the original file
                    directly in a new tab.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {certificate.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-[#171717]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-[#F8F8F8] px-6 py-4">
              <p className="text-xs text-[#666666]">
                {certificate.completionDate
                  ? `Completed: ${certificate.completionDate}`
                  : 'Completion date not listed — verify on original certificate'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-neutral-400"
                >
                  Close
                </button>
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C62828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8E1B1B]"
                >
                  {certificate.localFile ? (
                    <>
                      Open File <ExternalLink className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      Open Drive Folder <FolderOpen className="h-3.5 w-3.5" />
                    </>
                  )}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
