import { CollapsibleDepartments } from "./CollapsibleDepartments";
import { obtainableMarketsDepartments } from "./InitiativeDepartments";

export function ObtainableMarketsContent() {
  return (
    <div className="w-[1280px] mx-auto">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          {/* Icon */}
          <div className="bg-[#00c950] relative rounded-[10px] shrink-0 size-[64px] flex items-center justify-center">
            <svg className="block size-8" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <g>
                <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                <path d="M10.6667 16L14.6667 20L21.3333 12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
              </g>
            </svg>
          </div>
          
          {/* Title */}
          <div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[#007161] text-[14px] tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
              2026 Core Initiative
            </p>
            <h1 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] text-[48px] text-slate-800">
              Pursue Obtainable Markets
            </h1>
          </div>
        </div>
      </div>

      {/* What is This Initiative Card */}
      <div className="bg-white rounded-[14px] p-6 mb-8" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
        <h2 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
          What is This Initiative?
        </h2>
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] text-[#5b5b5c] text-[16px] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
          Our Pursue Obtainable Markets initiative focuses on identifying and capturing growth opportunities in underserved segments and geographic regions. By strategically expanding our reach and tailoring our offerings, we unlock new revenue streams while staying true to our core competencies.
        </p>
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] text-[#5b5b5c] text-[16px] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
          This initiative drives sustainable growth by helping us reach more customers who can benefit from our exceptional service and product selection, while maintaining the operational excellence that defines Clark.
        </p>
        
        {/* Strategic Pillars - Inside Card */}
        <div className="flex gap-4">
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Market Expansion
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Customer Acquisition
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Strategic Growth
            </p>
          </div>
        </div>
      </div>

      {/* Key Focus Areas */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] text-[32px] text-slate-800 mb-6">
          Key Focus Areas
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {/* Channel Initiatives */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-[#00c950] rounded-lg p-3">
                <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                  <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d="M9 22V12H15V22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-slate-800 mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Channel Initiatives
                </h3>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Expand reach through targeted channel strategies
                </p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Identify underserved geographic markets
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Develop channel-specific growth strategies
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Target high-potential customer segments
                </p>
              </li>
            </ul>
          </div>

          {/* Catalog Initiatives */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-[#00c950] rounded-lg p-3">
                <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                  <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-slate-800 mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Catalog Initiatives
                </h3>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Tailor product offerings to new market needs
                </p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Expand product categories for new segments
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Create market-specific product assortments
                </p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c950] mt-2 shrink-0"></div>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[22px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Optimize pricing for target markets
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Department Initiatives & Actions */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] text-[32px] text-slate-800 mb-6">
          Department Initiatives & Actions
        </h2>
        <CollapsibleDepartments departments={obtainableMarketsDepartments} />
      </div>
    </div>
  );
}
