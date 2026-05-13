import { Story, Citation } from "@/lib/data";

interface NarrativeProps {
  story: Story;
  onCite: (title: string, source: string, url: string) => void;
}

export function Narrative({ story, onCite }: NarrativeProps) {
  return (
    <div className="space-y-6 text-base leading-relaxed text-[#2a2a2a]">
      {story.paragraphs.map((para, idx) => (
        <p key={idx}>
          {para.text}
          {para.citations && para.citations.length > 0 && (
            <span className="inline-flex flex-wrap gap-1 ml-1">
              {para.citations.map((cite: Citation) => (
                <button
                  key={cite.id}
                  onClick={() => onCite(cite.label, cite.source, cite.url)}
                  className="text-xs text-[#8b4513] underline underline-offset-2 hover:text-[#a0522d] cursor-pointer font-sans"
                >
                  [{cite.label}]
                </button>
              ))}
            </span>
          )}
        </p>
      ))}
    </div>
  );
}
