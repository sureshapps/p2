import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

const VIDEO_URL = "/cv-video.mp4";

/**
 * Video popup: plays the CV video inline and starts automatically.
 * Bounces in on open and out on close. Closes with the × button, Escape or a
 * click outside the panel. Mounted by the parent only while it should be visible.
 */
function VideoModal({ onClose }) {
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef(null);
  const videoRef = useRef(null);

  const requestClose = () => {
    if (closing) return;
    videoRef.current?.pause();
    // With reduced motion there is no animation to wait for, so close now.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
  };

  // Autoplay: browsers allow sound here because the popup opens from a click.
  // If they still refuse, retry muted so the video at least starts.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, []);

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
    // The listener only needs to run once per mount.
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
        aria-labelledby="video-modal-title"
        onAnimationEnd={handleAnimationEnd}
        className={`relative flex flex-col w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-white/10 bg-[#1c1a19] shadow-2xl shadow-black/60 overflow-hidden ${
          closing ? "cv-bounce-out" : "cv-bounce-in"
        }`}
      >
        <header className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10">
          <h2 id="video-modal-title" className="text-white font-bold text-base sm:text-lg tracking-tight">
            Video Introduction
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label="Close video"
            className="p-2 rounded-xl border border-white/10 bg-white/5 text-white hover:border-[#f46c38]/40 hover:bg-[#f46c38]/10 transition-colors duration-200"
          >
            <FiX size={18} aria-hidden="true" />
          </button>
        </header>

        <video
          ref={videoRef}
          src={VIDEO_URL}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label="Suresh Kaleyannan video introduction"
          className="w-full max-h-[75vh] bg-black"
        />
      </div>
    </div>,
    document.body
  );
}

export default VideoModal;
