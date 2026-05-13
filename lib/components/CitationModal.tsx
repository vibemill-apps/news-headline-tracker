"use client";

import { useEffect, useRef } from "react";

interface CitationModalProps {
  content: {
    title: string;
    source: string;
    url: string;
  };
  onClose: () => void;
}

export function CitationModal({ content, onClose }: CitationModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full mx-4 p-6 font-sans">
        <h3 className="text-lg font-semibold text-[#1a1a1a]">Source Citation</h3>
        <p className="mt-3 text-sm text-[#4a4a4a]">
          <span className="font-medium">Reference:</span> {content.title}
        </p>
        <p className="mt-1 text-sm text-[#4a4a4a]">
          <span className="font-medium">Source:</span> {content.source}
        </p>
        <a
          href={content.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm text-[#8b4513] underline hover:text-[#a0522d]"
        >
          Read original article
        </a>
        <button
          onClick={onClose}
          className="mt-4 w-full rounded bg-[#1a1a1a] text-white py-2 text-sm hover:bg-[#333] transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
