export function PrinciplesHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#007161] to-[#005a4d] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-8 py-32">
        <div className="max-w-[768px]">
          {/* Badge */}
          <div className="inline-block mb-10">
            <div className="bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.3)] rounded-lg px-[9px] py-[3px]">
              <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                Our Foundation
              </p>
            </div>
          </div>

          {/* Heading */}
          <h1 className="mb-8 font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[56px] leading-[56px] text-white">
            Foundational Principles
          </h1>

          {/* Paragraph */}
          <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[20px] leading-[28px] text-[rgba(255,255,255,0.9)]" style={{ fontVariationSettings: "'opsz' 9" }}>
            12 foundational principles organized into three categories that define our culture at Clark Associates. They guide our decisions, shape our interactions, and define who we are as an organization.
          </p>
        </div>
      </div>
    </section>
  );
}
