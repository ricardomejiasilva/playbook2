import {
  Target,
  Heart,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { PageType } from "../types/navigation";

interface PrinciplesSectionProps {
  onNavigate?: (page: PageType, hash?: string) => void;
}

const principleCategories = [
  {
    icon: Target,
    title: "Passion for Excellence",
    sectionId: "passion-for-excellence",
    principles: [
      { number: 1, name: "Discipline" },
      { number: 2, name: "Work Ethic" },
      { number: 3, name: "Grit" },
      { number: 4, name: "Critical Thinking" },
    ],
  },
  {
    icon: Heart,
    title: "Do the Right Thing",
    sectionId: "do-the-right-thing",
    principles: [
      { number: 5, name: "Humility" },
      { number: 6, name: "Extreme Ownership" },
      { number: 7, name: "Radical Candor" },
      { number: 8, name: "Stewardship & Giving Back" },
    ],
  },
  {
    icon: TrendingUp,
    title: "Entrepreneurial Spirit",
    sectionId: "entrepreneurial-spirit",
    principles: [
      { number: 9, name: "Frugality" },
      { number: 10, name: "Calculated Risk" },
      { number: 11, name: "Adaptability & Innovation" },
      { number: 12, name: "Competition" },
    ],
  },
];

export function PrinciplesSection({
  onNavigate,
}: PrinciplesSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
          <div className="max-w-[672px]">
            <p
              className="text-[#007161] mb-4 font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] tracking-[0.98px] uppercase"
              style={{ fontVariationSettings: "'opsz' 14" }}
            >
              What Guides Us
            </p>
            <h2 className="mb-4 font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[48px] leading-[48px] text-slate-800">
              Foundational Principles
            </h2>
            <p
              className="text-[#5b5b5c] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px]"
              style={{ fontVariationSettings: "'opsz' 9" }}
            >
              12 foundational principles organized into three
              categories that define our culture and guide every
              decision we make.
            </p>
          </div>

          <button
            onClick={() => onNavigate?.("core-values")}
            className="bg-white border border-black/10 text-slate-800 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            View All Principles
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principleCategories.map((category) => (
            <div
              key={category.title}
              onClick={() =>
                onNavigate?.("core-values", category.sectionId)
              }
              className="bg-white border-2 border-black/10 rounded-2xl overflow-hidden cursor-pointer hover:border-[#007161]/30 transition-colors"
            >
              <div className="p-6 pb-8">
                <div className="w-12 h-12 bg-[#007161]/10 rounded-2xl flex items-center justify-center mb-6">
                  <category.icon
                    className="w-6 h-6 text-[#007161]"
                    strokeWidth={2}
                  />
                </div>
                <h3 className="mb-8 font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800">
                  {category.title}
                </h3>
              </div>

              <div className="px-6 pb-6 space-y-3">
                {category.principles.map((principle) => (
                  <div
                    key={principle.number}
                    className="flex items-center gap-3 px-3 py-3.5 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-7 h-7 bg-[#007161]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span
                        className="text-[#007161] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px]"
                        style={{
                          fontVariationSettings: "'opsz' 9",
                        }}
                      >
                        {principle.number}
                      </span>
                    </div>
                    <span
                      className="text-slate-800 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px]"
                      style={{
                        fontVariationSettings: "'opsz' 9",
                      }}
                    >
                      {principle.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}