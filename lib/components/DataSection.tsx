import { Story } from "@/lib/data";

interface DataSectionProps {
  stories: Story[];
}

export function DataSection({ stories }: DataSectionProps) {
  return (
    <section className="mt-16 space-y-12">
      {stories.map((story) => (
        <div key={story.id} className="border-t border-[#d4c9b8] pt-8">
          <h3 className="text-xl font-bold text-[#1a1a1a] font-sans mb-6">
            {story.id === "iran-war" ? "Cost Timeline" : "Score History"}
          </h3>

          {/* Inline timeline */}
          {story.timeline && (
            <div className="relative pl-6 border-l-2 border-[#b22222]">
              {story.timeline.map((event, idx) => (
                <div key={idx} className="mb-6 last:mb-0">
                  <div className="absolute left-[-9px] w-4 h-4 rounded-full bg-[#b22222] border-2 border-[#faf8f5]" />
                  <p className="text-sm font-semibold text-[#5a4a3a] font-sans">
                    {event.date}
                  </p>
                  <p className="text-base text-[#2a2a2a]">{event.event}</p>
                  {event.value && (
                    <p className="text-sm font-mono text-[#b22222]">
                      {event.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Small data list */}
          {story.dataList && (
            <div className="mt-8 grid grid-cols-2 gap-4">
              {story.dataList.map((item, idx) => (
                <div key={idx} className="bg-white/60 p-3 rounded border border-[#e0d6c8]">
                  <p className="text-xs uppercase tracking-wider text-[#7a6a5a] font-sans">
                    {item.label}
                  </p>
                  <p className="text-lg font-bold text-[#1a1a1a] font-sans mt-1">
                    {item.value}
                  </p>
                  {item.note && (
                    <p className="text-xs text-[#7a6a5a] mt-1">{item.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Simple chart (bar chart using divs) */}
          {story.chartData && (
            <div className="mt-8">
              <p className="text-sm font-semibold text-[#5a4a3a] font-sans mb-3">
                {story.id === "iran-war" ? "Monthly cost ($B)" : "Average math score"}
              </p>
              <div className="flex items-end gap-3 h-32">
                {story.chartData.map((point, idx) => {
                  const maxVal = Math.max(...story.chartData!.map((d) => d.cost));
                  const heightPct = (point.cost / maxVal) * 100;
                  return (
                    <div key={idx} className="flex flex-col items-center flex-1">
                      <div
                        className="w-full bg-[#b22222] rounded-t"
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-xs text-[#5a4a3a] mt-1 font-sans">
                        {point.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
