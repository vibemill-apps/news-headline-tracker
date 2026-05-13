"use client";

import { useState } from "react";
import { Hero } from "@/lib/components/Hero";
import { Narrative } from "@/lib/components/Narrative";
import { CitationModal } from "@/lib/components/CitationModal";
import { DataSection } from "@/lib/components/DataSection";
import { stories } from "@/lib/data";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", source: "", url: "" });

  const openCitation = (title: string, source: string, url: string) => {
    setModalContent({ title, source, url });
    setModalOpen(true);
  };

  const closeCitation = () => {
    setModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1a1a1a] font-serif">
      <article className="mx-auto max-w-[640px] px-3 py-12">
        <Hero story={stories[0]} />
        <Narrative story={stories[0]} onCite={openCitation} />
        <div className="my-16 border-t border-[#d4c9b8]" />
        <Hero story={stories[1]} />
        <Narrative story={stories[1]} onCite={openCitation} />
        <DataSection stories={stories} />
      </article>
      {modalOpen && (
        <CitationModal content={modalContent} onClose={closeCitation} />
      )}
    </main>
  );
}
