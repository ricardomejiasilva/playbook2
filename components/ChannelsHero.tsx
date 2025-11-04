export function ChannelsHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#007161] to-[#005a4d] overflow-hidden p-0 mt-[-4px] w-full">
      {/* Background blur effects */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute right-[40px] xs:right-[60px] sm:right-[80px] top-[20px] xs:top-[30px] sm:top-[40px] size-[200px] xs:size-[280px] sm:size-[384px] bg-white rounded-full blur-2xl xs:blur-3xl" />
        <div className="absolute left-[40px] xs:left-[60px] sm:left-[80px] top-[40px] xs:top-[50px] sm:top-[60px] size-[160px] xs:size-[240px] sm:size-[320px] bg-white rounded-full blur-2xl xs:blur-3xl" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 xs:px-6 sm:px-8 py-12 xs:py-16 sm:py-20 md:py-24 lg:py-[128px] relative w-full">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 xs:gap-10 sm:gap-12 w-full">
          {/* Left content */}
          <div className="flex-1 w-full lg:max-w-[744px]">
            {/* Badge */}
            <div className="inline-block mb-6 xs:mb-8 sm:mb-12">
              <div className="bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.2)] rounded-lg px-[9px] py-[3px]">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[11px] xs:text-[12px] leading-[14px] xs:leading-[16px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Distribution Network
                </p>
              </div>
            </div>

            {/* Heading */}
            <h1 className="mb-4 xs:mb-6 sm:mb-8 font-['DM_Serif_Display:Regular'] not-italic text-[36px] xs:text-[42px] sm:text-[48px] md:text-[56px] leading-tight text-white">
              Our Channels
            </h1>

            {/* Description */}
            <p className="mb-6 xs:mb-8 sm:mb-[32px] font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[16px] xs:text-[18px] sm:text-[20px] leading-[26px] xs:leading-[28px] sm:leading-[32.5px] text-[rgba(255,255,255,0.9)] max-w-[708px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Four strategic channels, one unified mission: delivering exceptional value and service to every customer we serve.
            </p>

            {/* Features */}
            <div className="flex flex-wrap items-center gap-4 xs:gap-6">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[13px] xs:text-[14px] leading-[18px] xs:leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Multi-Channel Strategy
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[13px] xs:text-[14px] leading-[18px] xs:leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Unified Infrastructure
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[13px] xs:text-[14px] leading-[18px] xs:leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Market Optimized
                </span>
              </div>
            </div>
          </div>

          {/* Right stats */}
          <div className="flex flex-col gap-3 xs:gap-4 w-full lg:w-auto lg:flex-shrink-0">
            <div className="flex gap-3 xs:gap-4 justify-center lg:justify-end">
              <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[12px] xs:rounded-[14px] px-[20px] xs:px-[25px] py-[20px] xs:py-[25px] w-[140px] xs:w-[160px] sm:w-[172px]">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[30px] xs:text-[32px] sm:text-[36px] leading-[34px] xs:leading-[36px] sm:leading-[40px] text-center text-white mb-1 xs:mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                  4
                </p>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] xs:text-[13px] sm:text-[14px] leading-[18px] xs:leading-[19px] sm:leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Strategic Channels
                </p>
              </div>
              <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[12px] xs:rounded-[14px] px-[20px] xs:px-[25px] py-[20px] xs:py-[25px] w-[140px] xs:w-[160px] sm:w-[172px]">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[30px] xs:text-[32px] sm:text-[36px] leading-[34px] xs:leading-[36px] sm:leading-[40px] text-center text-white mb-1 xs:mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                  ∞
                </p>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] xs:text-[13px] sm:text-[14px] leading-[18px] xs:leading-[19px] sm:leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Market Segments
                </p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[12px] xs:rounded-[14px] px-[20px] xs:px-[25px] py-[20px] xs:py-[25px] w-full max-w-[284px] xs:max-w-[324px] sm:max-w-[348px] mx-auto lg:mx-0">
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[30px] xs:text-[32px] sm:text-[36px] leading-[34px] xs:leading-[36px] sm:leading-[40px] text-center text-white mb-1 xs:mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                1
              </p>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] xs:text-[13px] sm:text-[14px] leading-[18px] xs:leading-[19px] sm:leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Unified Mission
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
