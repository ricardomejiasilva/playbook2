import { CollapsibleDepartments } from "./CollapsibleDepartments";
import { obtainableMarketsDepartments } from "./InitiativeDepartments";

export function ObtainableMarketsContent() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-8 sm:mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          {/* Icon */}
          <div className="bg-[#00c950] relative rounded-[10px] shrink-0 size-[64px] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" ><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
          </div>
          
          {/* Title */}
          <div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[#007161] text-[14px] tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
              2026 Core Initiative
            </p>
            <h1 className="font-['DM_Serif_Display:Regular'] leading-[36px] sm:leading-[48px] text-[32px] sm:text-[48px] text-slate-800">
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
        <div className="flex flex-wrap gap-3 sm:gap-4">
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
      <div className="mb-8 sm:mb-12">
        <h2 className="font-['DM_Serif_Display:Regular'] leading-[28px] sm:leading-[32px] text-[24px] sm:text-[32px] text-slate-800 mb-4 sm:mb-6">
          Key Focus Areas
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Channel Initiatives */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="mb-6">
              <div className="bg-[#00c950] rounded-lg p-3 w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" strokeWidth="2"  viewBox="0 0 24 24" fill="none" stroke="white" ><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-slate-800 mb-3" style={{ fontVariationSettings: "'opsz' 14" }}>
                Channel Initiatives
              </h3>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Expand and optimize our presence across all distribution channels to reach new customers and deepen relationships with existing ones through geographic expansion, digital enhancement, and strategic partnerships.
              </p>
            </div>
          </div>

          {/* Catalog Initiatives */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="mb-6">
              <div className="bg-[#00c950] rounded-lg p-3 w-fit mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"  strokeWidth="2" viewBox="0 0 24 24" fill="none" stroke="white"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>
              </div>
              <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-slate-800 mb-3" style={{ fontVariationSettings: "'opsz' 14" }}>
                Catalog Initiatives
              </h3>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Enhance product catalog breadth and depth in target markets to meet evolving customer needs through category expansion, private label development, and specialty solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Department Initiatives & Actions */}
      <div className="mb-8 sm:mb-12">
        <h2 className="font-['DM_Serif_Display:Regular'] leading-[28px] sm:leading-[32px] text-[24px] sm:text-[32px] text-slate-800 mb-4 sm:mb-6">
          Department Initiatives & Actions
        </h2>
        <CollapsibleDepartments departments={obtainableMarketsDepartments} />
      </div>
    </div>
  );
}
