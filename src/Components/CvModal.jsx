import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiDownload, FiExternalLink, FiX } from "react-icons/fi";

const CV_URL = "/Suresh_Kaleyannan_Principal_IT_Developer.pdf";

/**
 * CV viewer popup: shows the PDF inline with a download button.
 * Bounces in on open and out on close. Closes with the ×, Escape or a click
 * outside the panel. Mounted by the parent only while it should be visible.
 */
function CvModal({ onClose }) {
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef(null);

  const requestClose = () => {
    if (closing) return;
    // With reduced motion there is no animation to wait for, so close now.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
  };

  // Focus the close button, lock page scroll, close on Escape, and restore
  // focus to the opener when the popup goes away.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
    // requestClose changes identity each render; the listener only needs to
    // run once per mount, so the effect intentionally depends on nothing else.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Runs after the panel's bounce-out finishes, then unmounts the popup.
  const handleAnimationEnd = (e) => {
    if (closing && e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm ${
        closing ? "cv-fade-out" : "cv-fade-in"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        onAnimationEnd={handleAnimationEnd}
        className={`relative flex flex-col w-full max-w-4xl h-[88vh] rounded-2xl sm:rounded-3xl border border-white/10 bg-[#1c1a19] shadow-2xl shadow-black/60 overflow-hidden ${
          closing ? "cv-bounce-out" : "cv-bounce-in"
        }`}
      >
        <header className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10">
          <h2 id="cv-modal-title" className="text-white font-bold text-base sm:text-lg tracking-tight">
            Curriculum Vitae
          </h2>
          <div className="flex items-center gap-2">
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f46c38] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#ff7b47] transition-colors duration-300 shadow-lg shadow-[#f46c38]/20"
            >
              <FiDownload size={16} aria-hidden="true" />
              Download
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={requestClose}
              aria-label="Close CV"
              className="p-2 rounded-xl border border-white/10 bg-white/5 text-white hover:border-[#f46c38]/40 hover:bg-[#f46c38]/10 transition-colors duration-200"
            >
              <FiX size={18} aria-hidden="true" />
            </button>
          </div>
        </header>

        <iframe
          src={`${CV_URL}#view=FitH`}
          title="Suresh Kaleyannan CV"
          className="flex-1 w-full bg-white"
        />

        {/* Some mobile browsers cannot show a PDF inline; this always works. */}
        <p className="sm:hidden px-4 py-2 text-xs text-[#998f8f] border-t border-white/10">
          Can&apos;t see the PDF?{" "}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#f46c38] underline underline-offset-4"
          >
            Open it in a new tab <FiExternalLink size={12} aria-hidden="true" />
          </a>
        </p>
      </div>
    </div>,
    document.body
  );
}

export default CvModal;
