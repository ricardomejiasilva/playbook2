import { TrendingUp, Layers, BookOpen, ChevronRight, Target } from "lucide-react";
import { PageType } from "../types/navigation";

interface ExploreSectionProps {
  onNavigate?: (page: PageType) => void;
}

const cards = [
  {
    icon: TrendingUp,
    color: "#2B7FFF",
    title: "Distribution Channels",
    description: "Explore our multi-channel approach to serving foodservice professionals.",
    linkText: "View Channels",
    page: "channels-overview" as PageType,
  },
  {
    icon: Target,
    color: "#AD46FF",
    title: "Core Initiatives",
    description: "Our 2026 strategic priorities driving operational excellence and growth.",
    linkText: "View Initiatives",
    page: "core-initiatives-overview" as PageType,
  },
  {
    icon: BookOpen,
    color: "#00C950",
    title: "Departments Resources",
    description: "Department knowledge bases, resources, and best practices.",
    linkText: "Browse Wikis",
    page: "departments-forecasts-overview" as PageType,
  },
];

export function ExploreSection({ onNavigate }: ExploreSectionProps) {
  return (
     <section className="relative py-12 md:py-16 lg:py-20 overflow-hidden bg-[#f2faf8]">
  <div className="pointer-events-none absolute left-[-120px] top-[-120px] h-[350px] w-[350px] bg-white/80 blur-[100px] rounded-full" />
  <div className="pointer-events-none absolute right-[-150px] bottom-[-150px] h-[400px] w-[400px] bg-[#b7e8df]/20 blur-[140px] rounded-full" />

      <div className="max-w-[1280px] mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 font-['DM_Serif_Display:Regular'] not-italic text-[48px] leading-[48px] text-slate-800">Explore the Clark Playbook</h2>
          <p className="text-[#5b5b5c] max-w-[598px] mx-auto font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[18px] leading-[28px]" style={{ fontVariationSettings: "'opsz' 9" }}>
            Dive deeper into our strategic framework, channels, initiatives, and team resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white border-2 border-black/10 rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${card.color}15` }}
              >
                <card.icon className="w-7 h-7" style={{ color: card.color }} strokeWidth={2} />
              </div>
              
              <h3 className="mb-4 font-['DM_Sans:Bold',sans-serif] font-bold text-[24px] leading-[24px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>{card.title}</h3>
              
              <p className="text-[#5b5b5c] mb-4 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px]" style={{ fontVariationSettings: "'opsz' 9" }}>{card.description}</p>
              
              <button 
                onClick={() => onNavigate?.(card.page)}
                className="text-[#007161] hover:text-[#006151] flex items-center gap-1 transition-colors group font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" 
                style={{ fontVariationSettings: "'opsz' 9" }}
              >
                {card.linkText}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
