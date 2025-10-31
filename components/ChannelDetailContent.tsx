import { ReactNode } from "react";

interface ContentSection {
  title: string;
  paragraphs: string[];
  list?: string[];
  highlighted?: boolean;
}

interface ChannelDetailContentProps {
  intro: string;
  sections: ContentSection[];
  imagePlaceholder?: boolean;
}

export function ChannelDetailContent({ intro, sections, imagePlaceholder = true }: ChannelDetailContentProps) {
  return (
    <section className="bg-white flex justify-center">
      <div className="flex flex-col gap-[64px] items-center w-[768px]">
        {/* Image Placeholder */}
        {imagePlaceholder && (
          <div className="bg-slate-100 h-[576px] rounded-[16px] w-[1024px] relative -ml-[128px]">
            <div className="box-border flex flex-col h-[576px] items-start overflow-clip p-[8px] relative rounded-[inherit] w-[1024px]">
              <div className="bg-[#c4c4c4] h-[560px] shrink-0 w-full" />
            </div>
            <div aria-hidden="true" className="absolute border-8 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
          </div>
        )}

        {/* Introduction */}
        {intro && (
          <div className="h-[130px] relative shrink-0 w-full">
            <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[32.5px] left-0 text-[20px] text-slate-800 top-0 w-[695px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              {intro}
            </p>
          </div>
        )}

        {/* Divider */}
        {intro && <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" />}

        {/* Content Sections */}
        {sections.map((section, index) => (
          <div key={index} className="flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            {/* Heading */}
            <div className="h-[48px] relative shrink-0 w-full">
              <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-slate-800 top-0 whitespace-pre">
                {section.title}
              </p>
            </div>
            
            {/* Paragraphs Container */}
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
              <div className="bg-[rgba(230,247,243,0.2)] h-[268px] relative rounded-[14px] shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-[#007161] border-[0px_0px_0px_4px] border-solid inset-0 pointer-events-none rounded-[14px]" />
                <div className="size-full">
                  <div className="box-border flex flex-col h-[268px] items-start pb-0 pl-[36px] pr-[32px] pt-[32px] relative w-full">
                    <div className="flex flex-col gap-[16px] h-[204px] items-start relative shrink-0 w-full">
                      {section.list.map((item, lIndex) => (
                        <div key={lIndex} className="h-[28px] relative shrink-0 w-full">
                          <div className="absolute bg-[#007161] left-0 rounded-[3.35544e+07px] size-[8px] top-[8px]" />
                          <div className="absolute h-[28px] left-[20px] top-0">
                            <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
                              {item}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {section.list && !section.highlighted && (
              <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                {section.list.map((item, lIndex) => (
                  <div key={lIndex} className="h-[28px] relative shrink-0 w-full">
                    <div className="absolute bg-[#007161] left-0 rounded-[3.35544e+07px] size-[8px] top-[8px]" />
                    <div className="absolute h-[28px] left-[20px] top-0">
                      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
