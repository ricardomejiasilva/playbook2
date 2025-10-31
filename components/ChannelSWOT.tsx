import svgPaths from "../imports/svg-0ew5fodszd";

interface SWOTItem {
  title: string;
  description: string;
}

interface ChannelSWOTProps {
  strengths: SWOTItem[];
  weaknesses: SWOTItem[];
  opportunities: SWOTItem[];
  threats: SWOTItem[];
}

export function ChannelSWOT({ strengths, weaknesses, opportunities, threats }: ChannelSWOTProps) {
  return (
    <section className="bg-white flex justify-center">
      <div className="flex flex-col gap-[32px] h-auto items-start relative shrink-0 w-[1190px]">
        {/* Heading */}
        <div className="h-[48px] relative shrink-0 w-full">
          <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-slate-800 top-0 whitespace-pre">
            SWOT Analysis
          </p>
        </div>

        {/* SWOT Items Container */}
        <div className="flex flex-col gap-[48px] items-start relative shrink-0 w-full">
          {/* Strengths */}
          <div className="h-auto relative shrink-0 w-full">
            <div className="absolute h-[32px] left-[64.5px] top-0 w-[704px]">
              <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                Strengths
              </p>
            </div>
            <div className="absolute left-[64.5px] top-[44px] w-[704px]">
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[0] text-[#5b5b5c] text-[18px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                {strengths.map((item, index) => (
                  <p key={index} className="leading-[29.25px] mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    {item.description && <span> – {item.description}</span>}
                  </p>
                ))}
              </div>
            </div>
            <div className="absolute bg-[#007161] flex items-center justify-center left-[0.5px] rounded-[10px] size-[48px] top-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.p1d820380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p27451300} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p2981fe00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p161d4800} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Weaknesses */}
          <div className="h-auto relative shrink-0 w-full">
            <div className="absolute h-[32px] left-[64px] top-0 w-[704px]">
              <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                Weaknesses
              </p>
            </div>
            <div className="absolute left-[64px] top-[44px] w-[704px]">
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
                {weaknesses.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    {item.description && <span> – {item.description}</span>}
                  </p>
                ))}
              </div>
            </div>
            <div className="absolute bg-[#007161] flex items-center justify-center left-0 rounded-[10px] size-[48px] top-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d="M16 7H22V13" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p13253c0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Opportunities */}
          <div className="h-auto relative shrink-0 w-full">
            <div className="absolute h-[32px] left-[64px] top-0 w-[704px]">
              <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                Opportunities
              </p>
            </div>
            <div className="absolute left-[64px] top-[44px] w-[704px]">
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
                {opportunities.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    {item.description && <span> – {item.description}</span>}
                  </p>
                ))}
              </div>
            </div>
            <div className="absolute bg-[#007161] flex items-center justify-center left-0 rounded-[10px] size-[48px] top-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3c6311f0} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d728000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Threats */}
          <div className="h-auto relative shrink-0 w-full">
            <div className="absolute h-[32px] left-[64px] top-0 w-[704px]">
              <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                Threats
              </p>
            </div>
            <div className="absolute left-[64px] top-[44px] w-[704px]">
              <div className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[29.25px] text-[#5b5b5c] text-[18px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
                {threats.map((item, index) => (
                  <p key={index} className="mb-0">
                    <span className="font-['DM_Sans:Bold',sans-serif] font-bold" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {item.title}
                    </span>
                    {item.description && <span> – {item.description}</span>}
                  </p>
                ))}
              </div>
            </div>
            <div className="absolute bg-[#007161] flex items-center justify-center left-0 rounded-[10px] size-[48px] top-0">
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d={svgPaths.pace200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3d58bb40} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 12H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
