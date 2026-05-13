import { Story } from "@/lib/data";

interface HeroProps {
  story: Story;
}

export function Hero({ story }: HeroProps) {
  return (
    <header className="mb-12">
      <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-[#1a1a1a] font-sans">
        {story.headline}
      </h1>
      <p className="mt-4 text-lg text-[#5a4a3a] italic leading-relaxed">
        {story.subtitle}
      </p>
      <div className="mt-8 flex items-baseline gap-2">
        <span className="text-7xl md:text-8xl font-extrabold text-[#b22222] font-sans leading-none">
          {story.heroNumber}
        </span>
        <span className="text-sm uppercase tracking-widest text-[#7a6a5a] font-sans">
          {story.heroLabel}
        </span>
      </div>
      <p className="mt-6 text-base leading-relaxed text-[#3a3a3a]">
        {story.lede}
      </p>
    </header>
  );
}
