import { ReactNode } from "react";
import svgPaths from "../imports/svg-0ew5fodszd";

interface ContentSection {
  title: string;
  paragraphs: string[];
  list?: string[];
  highlighted?: boolean;
}

interface SWOTItem {
  title: string;
  description: string;
}

interface ChannelMainContentProps {
  intro: string;
  sections: ContentSection[];
  swotData: {
    strengths: SWOTItem[];
    weaknesses: SWOTItem[];
    opportunities: SWOTItem[];
    threats: SWOTItem[];
  };
  approachSections: ContentSection[];
  ctaDescription: string;
}

export function ChannelMainContent({
  intro,
  sections,
  swotData,
  approachSections,
  ctaDescription,
}: ChannelMainContentProps) {
  return (
    <div className="flex flex-col gap-[64px] items-center w-[768px] mx-auto py-16">
      {/* Intro Paragraph */}
      <div className="relative shrink-0 w-full">
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[32.5px] text-[20px] text-slate-800 w-[695px]" style={{ fontVariationSettings: "'opsz' 9" }}>
          {intro}
        </p>
      </div>

      {/* Divider */}
      <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />

      {/* Content Sections */}
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          {/* Heading */}
          <div className="relative shrink-0 w-full">
            <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] not-italic text-[48px] text-slate-800">
              {section.title}
            </p>
          </div>

          {/* Paragraphs */}
          <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            {section.paragraphs.map((paragraph, pIndex) => (
              <div key={pIndex} className="relative shrink-0 w-full">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  {paragraph}
                </p>
              </div>
            ))}
          </div>

          {/* Optional List */}
          {section.list && section.highlighted && (
            <div className="bg-[rgba(230,247,243,0.2)] relative rounded-[14px] shrink-0 w-full border-l-4 border-[#007161] py-8 px-9">
              <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                {section.list.map((item, lIndex) => (
                  <div key={lIndex} className="relative shrink-0 w-full flex items-center gap-5">
                    <div className="bg-[#007161] rounded-full size-[8px] shrink-0" />
                    <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] text-[18px] text-slate-800" style={{ fontVariationSettings: "'opsz' 9" }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Divider */}
      <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />

      {/* SWOT Analysis */}
      <div className="flex flex-col gap-[32px] items-start relative shrink-0 w-full">
        {/* Heading */}
        <div className="relative shrink-0 w-full">
          <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] not-italic text-[48px] text-slate-800">
            SWOT Analysis
          </p>
        </div>

        {/* SWOT Items */}
        <div className="flex flex-col gap-[48px] items-start relative shrink-0 w-full">
          {/* Strengths */}
          <div className="relative shrink-0 w-full flex gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[10px] size-[48px] shrink-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.p1d820380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p27451300} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p2981fe00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p161d4800} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] not-italic text-[32px] text-slate-800 mb-3">
                Strengths
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.strengths.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span> – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Weaknesses */}
          <div className="relative shrink-0 w-full flex gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[10px] size-[48px] shrink-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d="M16 7H22V13" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p13253c0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] not-italic text-[32px] text-slate-800 mb-3">
                Weaknesses
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.weaknesses.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span> – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Opportunities */}
          <div className="relative shrink-0 w-full flex gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[10px] size-[48px] shrink-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3c6311f0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d728000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] not-italic text-[32px] text-slate-800 mb-3">
                Opportunities
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.opportunities.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span> – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Threats */}
          <div className="relative shrink-0 w-full flex gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[10px] size-[48px] shrink-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d58bb40} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 12H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] not-italic text-[32px] text-slate-800 mb-3">
                Threats
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.threats.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span> – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />

      {/* Approach Sections */}
      {approachSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full">
            <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] not-italic text-[48px] text-slate-800">
              {section.title}
            </p>
          </div>
          <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            {section.paragraphs.map((paragraph, pIndex) => (
              <div key={pIndex} className="relative shrink-0 w-full">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* CTA */}
      <div className="bg-[rgba(0,113,97,0.05)] relative rounded-[16px] shrink-0 w-full border-2 border-[rgba(0,113,97,0.1)] p-[50px]">
        <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full">
            <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] not-italic text-[32px] text-slate-800">
              Ready to Learn More?
            </p>
          </div>
          <div className="relative shrink-0 w-full">
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] text-[#5b5b5c] text-[18px] max-w-[622px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              {ctaDescription}
            </p>
          </div>
          <div className="flex gap-[16px] items-center mt-8">
            <button className="bg-[#007161] flex gap-[8px] items-center justify-center rounded-[8px] py-[10px] px-[24px] hover:bg-[#005a4d] transition-colors">
              <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] text-[14px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                Contact Our Team
              </p>
            </button>
            <button className="bg-white border border-[rgba(0,0,0,0.1)] flex gap-[8px] items-center justify-center py-[10px] px-[24px] rounded-[8px] hover:bg-slate-50 transition-colors">
              <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] text-[14px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                View Resources
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
