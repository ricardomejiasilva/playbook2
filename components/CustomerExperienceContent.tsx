import { CollapsibleDepartments } from "./CollapsibleDepartments";
import { customerExperienceDepartments } from "./InitiativeDepartments";

export function CustomerExperienceContent() {
  return (
    <div className="w-[1280px] mx-auto">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          {/* Icon */}
          <div className="bg-[#ad46ff] relative rounded-[10px] shrink-0 size-[64px] flex items-center justify-center">
            <svg className="block size-8" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.6667 28V25.3333C22.6667 23.9188 22.1048 22.5623 21.1046 21.5621C20.1044 20.5619 18.7478 20 17.3333 20H9.33333C7.91885 20 6.56229 20.5619 5.5621 21.5621C4.5619 22.5623 4 23.9188 4 25.3333V28" />
              <path d="M13.3333 14.6667C16.2789 14.6667 18.6667 12.2789 18.6667 9.33333C18.6667 6.38781 16.2789 4 13.3333 4C10.3878 4 8 6.38781 8 9.33333C8 12.2789 10.3878 14.6667 13.3333 14.6667Z" />
              <path d="M28 28.0001V25.3334C27.9993 24.1473 27.6143 23.0001 26.9082 22.0686C26.2022 21.1372 25.2161 20.4758 24.1067 20.1868" />
              <path d="M20.1067 4.18677C21.2178 4.47476 22.2057 5.13636 22.9127 6.06919C23.6197 7.00202 24.0049 8.15109 24.0049 9.33927C24.0049 10.5274 23.6197 11.6765 22.9127 12.6093C22.2057 13.5422 21.2178 14.2038 20.1067 14.4918" />
            </svg>
          </div>
          
          {/* Title */}
          <div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[#007161] text-[14px] tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
              2026 Core Initiative
            </p>
            <h1 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] text-[48px] text-slate-800">
              Elevate Our Customer Experience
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
          Our Customer Experience initiative puts the customer at the center of everything we do. From the moment they place an order to the delivery at their door, we're committed to exceeding expectations through reliable service, quality products, and responsive support.
        </p>
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] text-[#5b5b5c] text-[16px] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
          In today's competitive landscape, operational excellence and product selection are table stakes. What differentiates us is the total experience we deliver—seamless ordering, accurate fulfillment, on-time delivery, and exceptional support when issues arise.
        </p>
        
        {/* Strategic Pillars - Inside Card */}
        <div className="flex gap-4">
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Customer-Centric
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Quality Focus
            </p>
          </div>
          <div className="bg-[#2b4c55] h-[22px] rounded-[8px] px-[9px] py-[3px] flex items-center justify-center">
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
              Continuous Improvement
            </p>
          </div>
        </div>
      </div>

      {/* Key Focus Areas */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] text-[32px] text-slate-800 mb-6">
          Key Focus Areas
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {/* Click to Door */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#ad46ff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M14 18V6C14 5.46957 13.7893 4.96086 13.4142 4.58579C13.0391 4.21071 12.5304 4 12 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V17C2 17.2652 2.10536 17.5196 2.29289 17.7071C2.48043 17.8946 2.73478 18 3 18H5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M15 18H9" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M19 18H21C21.2652 18 21.5196 17.8946 21.7071 17.7071C21.8946 17.5196 22 17.2652 22 17V13.35C21.9996 13.1231 21.922 12.903 21.78 12.726L18.3 8.376C18.2065 8.25888 18.0878 8.16428 17.9528 8.0992C17.8178 8.03412 17.6699 8.00021 17.52 8H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M17 20C18.1046 20 19 19.1046 19 18C19 16.8954 18.1046 16 17 16C15.8954 16 15 16.8954 15 18C15 19.1046 15.8954 20 17 20Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M7 20C8.10457 20 9 19.1046 9 18C9 16.8954 8.10457 16 7 16C5.89543 16 5 16.8954 5 18C5 19.1046 5.89543 20 7 20Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              Click to Door
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Optimize the entire customer journey from order placement to final delivery, ensuring a seamless, reliable, and delightful experience.
            </p>
          </div>

          {/* Product Quality Assurance */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#ad46ff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0203 11.67 21.94C7.5 20.5 4 18 4 13V6C4 5.73478 4.10536 5.48043 4.29289 5.29289C4.48043 5.10536 4.73478 5 5 5C7 5 9.5 3.8 11.24 2.28C11.4519 2.099 11.7214 1.99955 12 1.99955C12.2786 1.99955 12.5481 2.099 12.76 2.28C14.51 3.81 17 5 19 5C19.2652 5 19.5196 5.10536 19.7071 5.29289C19.8946 5.48043 20 5.73478 20 6V13Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              Product Quality Assurance
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Ensure consistent product quality and performance through robust quality assurance processes, supplier management, and proactive issue resolution.
            </p>
          </div>

          {/* Modern Merchant Organization */}
          <div className="bg-white rounded-[14px] p-6" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
            <div className="bg-[#ad46ff] rounded-[10px] size-[48px] flex items-center justify-center mb-6">
              <svg className="block size-6" fill="none" viewBox="0 0 24 24">
                <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M16 3.128C16.8578 3.35037 17.6174 3.85126 18.1597 4.55206C18.702 5.25286 18.9962 6.11389 18.9962 7C18.9962 7.88611 18.702 8.74714 18.1597 9.44794C17.6174 10.1487 16.8578 10.6496 16 10.872" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M22 21V19C21.9993 18.1137 21.7044 17.2528 21.1614 16.5523C20.6184 15.8519 19.8581 15.3516 19 15.13" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] text-[24px] text-slate-800 mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
              Modern Merchant Organization
            </h3>
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Build a customer-centric merchandising structure aligned with market needs, empowering teams to make data-driven decisions about products.
            </p>
          </div>
        </div>
      </div>

      {/* Department Initiatives & Actions */}
      <div className="mb-12">
        <h2 className="font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] text-[32px] text-slate-800 mb-6">
          Department Initiatives & Actions
        </h2>
        <CollapsibleDepartments departments={customerExperienceDepartments} />
      </div>
    </div>
  );
}
