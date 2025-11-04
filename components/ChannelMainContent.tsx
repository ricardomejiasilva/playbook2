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
    <div className="flex flex-col gap-[48px] xs:gap-[56px] sm:gap-[64px] items-center py-12 xs:py-14 sm:py-16 overflow-hidden w-full">
      {/* Content container with narrow width */}
      <div className="flex flex-col gap-[48px] xs:gap-[56px] sm:gap-[64px] items-center w-full max-w-[768px] mx-auto px-4 xs:px-6 sm:px-8">
        {/* Intro Paragraph */}
        <div className="relative shrink-0 w-full">
          <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[26px] xs:leading-[28px] sm:leading-[30px] md:leading-[32.5px] text-[16px] xs:text-[17px] sm:text-[18px] md:text-[20px] text-slate-800 w-full max-w-[695px]" style={{ fontVariationSettings: "'opsz' 9" }}>
            {intro}
          </p>
        </div>

        {/* Divider */}
        <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />

        {/* Content Sections */}
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="flex flex-col gap-[24px] xs:gap-[28px] sm:gap-[32px] items-start relative shrink-0 w-full">
            {/* Heading */}
            <div className="relative shrink-0 w-full">
              <p className="font-['DM_Serif_Display:Regular'] font-normal leading-[32px] xs:leading-[38px] sm:leading-[42px] md:leading-[48px] not-italic text-[32px] xs:text-[38px] sm:text-[42px] md:text-[48px] text-slate-800">
                {section.title}
              </p>
            </div>

            {/* Paragraphs */}
            <div className="flex flex-col gap-[18px] xs:gap-[20px] sm:gap-[24px] items-start relative shrink-0 w-full">
              {section.paragraphs.map((paragraph, pIndex) => (
                <div key={pIndex} className="relative shrink-0 w-full">
                  <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            {/* Optional List */}
            {section.list && section.highlighted && (
              <div className="bg-[rgba(230,247,243,0.2)] relative rounded-[10px] xs:rounded-[12px] sm:rounded-[14px] shrink-0 w-full border-l-[3px] xs:border-l-4 border-[#007161] py-6 xs:py-7 sm:py-8 px-6 xs:px-7 sm:px-9">
                <div className="flex flex-col gap-[12px] xs:gap-[14px] sm:gap-[16px] items-start relative shrink-0 w-full">
                  {section.list.map((item, lIndex) => (
                    <div key={lIndex} className="relative shrink-0 w-full flex items-center gap-4 xs:gap-[18px] sm:gap-5">
                      <div className="bg-[#007161] rounded-full size-[6px] xs:size-[7px] sm:size-[8px] shrink-0" />
                      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] xs:leading-[26px] sm:leading-[28px] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] text-slate-800" style={{ fontVariationSettings: "'opsz' 9" }}>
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
      </div>

      {/* SWOT Analysis - Wider container */}
      <div className="flex flex-col gap-[24px] xs:gap-[28px] sm:gap-[32px] w-full max-w-[1190px] m-auto px-4 xs:px-6 sm:px-8">
        {/* Heading */}
        <div className="relative shrink-0 w-full">
          <p className="font-['DM_Serif_Display:Regular'] leading-[32px] xs:leading-[38px] sm:leading-[42px] md:leading-[48px] not-italic text-[32px] xs:text-[38px] sm:text-[42px] md:text-[48px] text-slate-800">
            SWOT Analysis
          </p>
        </div>

        {/* SWOT Items */}
        <div className="flex flex-col gap-[36px] xs:gap-[42px] sm:gap-[48px] items-start relative shrink-0 w-full">
          {/* Strengths */}
          <div className="relative shrink-0 w-full flex gap-[12px] xs:gap-[14px] sm:gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[8px] xs:rounded-[9px] sm:rounded-[10px] size-[36px] xs:size-[42px] sm:size-[48px] shrink-0">
              <svg className="block size-[18px] xs:size-[21px] sm:size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.p1d820380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p27451300} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p2981fe00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p161d4800} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular'] leading-[24px] xs:leading-[28px] sm:leading-[32px] not-italic text-[24px] xs:text-[28px] sm:text-[32px] text-slate-800 mb-2 xs:mb-2.5 sm:mb-3">
                Strengths
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] space-y-1.5 xs:space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.strengths.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span className="font-thin" > – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Weaknesses */}
          <div className="relative shrink-0 w-full flex gap-[12px] xs:gap-[14px] sm:gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[8px] xs:rounded-[9px] sm:rounded-[10px] size-[36px] xs:size-[42px] sm:size-[48px] shrink-0">
              <svg className="block size-[18px] xs:size-[21px] sm:size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d="M16 7H22V13" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p13253c0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular'] leading-[24px] xs:leading-[28px] sm:leading-[32px] not-italic text-[24px] xs:text-[28px] sm:text-[32px] text-slate-800 mb-2 xs:mb-2.5 sm:mb-3">
                Weaknesses
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] space-y-1.5 xs:space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.weaknesses.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span className="font-thin" > – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Opportunities */}
          <div className="relative shrink-0 w-full flex gap-[12px] xs:gap-[14px] sm:gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[8px] xs:rounded-[9px] sm:rounded-[10px] size-[36px] xs:size-[42px] sm:size-[48px] shrink-0">
              <svg className="block size-[18px] xs:size-[21px] sm:size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3c6311f0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d728000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular'] leading-[24px] xs:leading-[28px] sm:leading-[32px] not-italic text-[24px] xs:text-[28px] sm:text-[32px] text-slate-800 mb-2 xs:mb-2.5 sm:mb-3">
                Opportunities
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] space-y-1.5 xs:space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.opportunities.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span className="font-thin" > – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Threats */}
          <div className="relative shrink-0 w-full flex gap-[12px] xs:gap-[14px] sm:gap-[16px]">
            <div className="bg-[#007161] flex items-center justify-center rounded-[8px] xs:rounded-[9px] sm:rounded-[10px] size-[36px] xs:size-[42px] sm:size-[48px] shrink-0">
              <svg className="block size-[18px] xs:size-[21px] sm:size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d58bb40} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 12H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-['DM_Serif_Display:Regular'] leading-[24px] xs:leading-[28px] sm:leading-[32px] not-italic text-[24px] xs:text-[28px] sm:text-[32px] text-slate-800 mb-2 xs:mb-2.5 sm:mb-3">
                Threats
              </h3>
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] space-y-1.5 xs:space-y-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                {swotData.threats.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    <span className="font-thin" > – {item.description}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content container with narrow width for remaining sections */}
      <div className="flex flex-col gap-[48px] xs:gap-[56px] sm:gap-[64px] items-center w-full max-w-[768px] mx-auto px-4 xs:px-6 sm:px-8">
        {/* Divider */}
        <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />

        {/* Approach Sections */}
        {approachSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="flex flex-col gap-[24px] xs:gap-[28px] sm:gap-[32px] items-start relative shrink-0 w-full">
            <div className="relative shrink-0 w-full">
              <p className="font-['DM_Serif_Display:Regular'] leading-[32px] xs:leading-[38px] sm:leading-[42px] md:leading-[48px] not-italic text-[32px] xs:text-[38px] sm:text-[42px] md:text-[48px] text-slate-800">
                {section.title}
              </p>
            </div>
            <div className="flex flex-col gap-[18px] xs:gap-[20px] sm:gap-[24px] items-start relative shrink-0 w-full">
              {section.paragraphs.map((paragraph, pIndex) => (
                <div key={pIndex} className="relative shrink-0 w-full">
                  <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] xs:leading-[26px] sm:leading-[28px] md:leading-[29.25px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="bg-[rgba(0,113,97,0.05)] relative rounded-[12px] xs:rounded-[14px] sm:rounded-[16px] shrink-0 w-full border-[1.5px] xs:border-2 border-[rgba(0,113,97,0.1)] p-6 xs:p-8 sm:p-10 md:p-[50px]">
          <div className="flex flex-col gap-[12px] xs:gap-[14px] sm:gap-[16px] items-start relative shrink-0 w-full">
            <div className="relative shrink-0 w-full">
              <p className="font-['DM_Serif_Display:Regular'] font-normal leading-[24px] xs:leading-[28px] sm:leading-[32px] not-italic text-[24px] xs:text-[28px] sm:text-[32px] text-slate-800">
                Ready to Learn More?
              </p>
            </div>
            <div className="relative shrink-0 w-full">
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] xs:leading-[26px] sm:leading-[28px] text-[#5b5b5c] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] max-w-[622px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                {ctaDescription}
              </p>
            </div>
            <div className="flex flex-row xs:flex-row gap-[12px] xs:gap-[14px] sm:gap-[16px] items-stretch xs:items-center mt-6 xs:mt-7 sm:mt-8 w-full xs:w-auto">
              <button className="bg-[#007161] flex gap-[8px] items-center justify-center rounded-[6px] xs:rounded-[7px] sm:rounded-[8px] py-[8px] xs:py-[9px] sm:py-[10px] px-[20px] xs:px-[22px] sm:px-[24px] hover:bg-[#005a4d] transition-colors">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[18px] xs:leading-[19px] sm:leading-[20px] text-[13px] xs:text-[13.5px] sm:text-[14px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Contact Our Team
                </p>
              </button>
              <button className="bg-white border border-[rgba(0,0,0,0.1)] flex gap-[8px] items-center justify-center py-[8px] xs:py-[9px] sm:py-[10px] px-[20px] xs:px-[22px] sm:px-[24px] rounded-[6px] xs:rounded-[7px] sm:rounded-[8px] hover:bg-slate-50 transition-colors">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[18px] xs:leading-[19px] sm:leading-[20px] text-[13px] xs:text-[13.5px] sm:text-[14px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                  View Resources
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
