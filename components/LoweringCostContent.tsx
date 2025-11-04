import { CollapsibleDepartments } from "./CollapsibleDepartments";
import { costToServeDepartments } from "./InitiativeDepartments";

export function LoweringCostContent() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Icon */}
          <div className="bg-[#2b7fff] relative rounded-[10px] shrink-0 size-[64px] flex items-center justify-center">
            <svg className="block size-8" fill="none" viewBox="0 0 32 32" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round">
              <path d="M29.3333 21.3333L18.6667 10.6667L12 17.3333L2.66667 8" />
              <path d="M21.3333 21.3333H29.3333V13.3333" />
            </svg>
          </div>
          
          {/* Title */}
          <div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[#007161] text-[14px] tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
              2026 Core Initiative
            </p>
            <h1 className="font-['DM_Serif_Display:Regular'] leading-[48px] text-[48px] text-slate-800">
              Lowering Our Cost to Serve
            </h1>
          </div>
        </div>
      </div>

      {/* What is This Initiative Card */}
      <div className="bg-white rounded-[14px] p-6 mb-8" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
        <h2 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
          What is This Initiative?
        </h2>
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[26px] text-[#5b5b5c] text-[16px] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
          Our Cost to Serve initiative focuses on systematically reducing operational expenses while maintaining or improving service quality. By optimizing distribution, leveraging technology, and implementing disciplined spend control, we create sustainable competitive advantages and free up resources for strategic investments.
        </p>
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[26px] text-[#5b5b5c] text-[16px] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
          This initiative is critical to our long-term success because it allows us to remain price-competitive, invest more in innovation and employee development, and weather economic challenges while continuing to grow.
        </p>
        
        {/* Strategic Pillars - Inside Card */}
        <div className="flex gap-4">
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Operational Efficiency
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Technology Innovation
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Financial Discipline
            </p>
          </div>
        </div>
      </div>

      {/* Key Focus Areas */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular'] leading-[32px] text-[32px] text-slate-800 mb-6">
          Key Focus Areas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Distribution & SKU Optimization */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#2b7fff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M11 21.73C11.304 21.9055 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69752 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69752 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M12 22V12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M3.29 7L12 12L20.71 7" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M7.5 4.27L16.5 9.42" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              Distribution & SKU Optimization
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Optimize our distribution network and SKU management to reduce handling costs, improve inventory turns, and streamline sourcing strategies.
            </p>
          </div>

          {/* AI & Process Optimization */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#2b7fff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M12 20V22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M12 2V4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M17 20V22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M17 2V4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 12H4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 17H4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M2 7H4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M20 12H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M20 17H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M20 7H22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M7 20V22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M7 2V4" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M15 8H9C8.44772 8 8 8.44772 8 9V15C8 15.5523 8.44772 16 9 16H15C15.5523 16 16 15.5523 16 15V9C16 8.44772 15.5523 8 15 8Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              AI & Process Optimization
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Leverage artificial intelligence and automation to streamline operations, reduce manual effort, and improve decision-making across the organization.
            </p>
          </div>

          {/* Spend Control */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#2b7fff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M18 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V4C20 2.89543 19.1046 2 18 2Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M8 6H16" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M16 14V18" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M16 10H16.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M12 10H12.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M8 10H8.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M12 14H12.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M8 14H8.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M12 18H12.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M8 18H8.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              Spend Control
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Implement rigorous cost management practices across all functions to ensure disciplined spending and maximize return on investment.
            </p>
          </div>
        </div>
      </div>

      {/* Department Initiatives & Actions */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular'] leading-[32px] text-[32px] text-slate-800 mb-8">
          Department Initiatives & Actions
        </h2>
        <CollapsibleDepartments departments={costToServeDepartments} />
      </div>
    </div>
  );
}
