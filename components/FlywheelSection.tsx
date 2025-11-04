export function FlywheelSection() {
  return (
<section className="relative py-20 overflow-hidden bg-[#f2faf8]">
  {/* <div className="pointer-events-none absolute left-[-150px] bottom-[-120px] h-[500px] w-[500px] bg-[#007161]/25 blur-[140px] rounded-full" /> */}


      <div className="max-w-[1280px] mx-auto px-8">
        <div className="text-center mb-16">
          <p className="text-[#007161] mb-4 font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] tracking-[0.98px] uppercase" style={{ fontVariationSettings: "'opsz' 14" }}>
            Our Engine of Growth
          </p>
          <h2 className="mb-6 font-['DM_Serif_Display:Regular'] not-italic text-[48px] leading-[48px] text-slate-800">The Clark Flywheel</h2>
          <p className="text-[#5b5b5c] max-w-[762px] mx-auto font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[18px] leading-[28px]" style={{ fontVariationSettings: "'opsz' 9" }}>
            Our flywheel represents the virtuous cycle that drives our success and creates lasting value for all stakeholders. Each element reinforces the others, building momentum that compounds over time.
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-2 border-black/10 shadow-xl h-[600px] lg:h-[972px] flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-8 h-8 text-[#007161]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <p className="text-gray-500 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px]" style={{ fontVariationSettings: "'opsz' 9" }}>Flywheel Diagram Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  );
}
