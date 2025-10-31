export function ChannelsHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#007161] to-[#005a4d] overflow-hidden p-[0px] mt-[-4px] mr-[0px] mb-[0px] ml-[0px]">
      {/* Background blur effects */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute right-[80px] top-[40px] size-[384px] bg-white rounded-full blur-3xl" />
        <div className="absolute left-[80px] top-[60px] size-[320px] bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1280px] mx-auto px-8 py-[128px] relative">
        <div className="flex items-center gap-12">
          {/* Left content */}
          <div className="flex-1 max-w-[744px]">
            {/* Badge */}
            <div className="inline-block mb-12">
              <div className="bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.2)] rounded-lg px-[9px] py-[3px]">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Distribution Network
                </p>
              </div>
            </div>

            {/* Heading */}
            <h1 className="mb-8 font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[56px] leading-[56px] text-white">
              Our Channels
            </h1>

            {/* Description */}
            <p className="mb-[32px] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[20px] leading-[32.5px] text-[rgba(255,255,255,0.9)] max-w-[708px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Four strategic channels, one unified mission: delivering exceptional value and service to every customer we serve.
            </p>

            {/* Features */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Multi-Channel Strategy
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Unified Infrastructure
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Market Optimized
                </span>
              </div>
            </div>
          </div>

          {/* Right stats */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] py-[25px] w-[172px]">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[36px] leading-[40px] text-center text-white mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                  4
                </p>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Strategic Channels
                </p>
              </div>
              <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] py-[25px] w-[172px]">
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[36px] leading-[40px] text-center text-white mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                  ∞
                </p>
                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  Market Segments
                </p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] py-[25px] w-[360px]">
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[36px] leading-[40px] text-center text-white mb-2" style={{ fontVariationSettings: "'opsz' 9" }}>
                1
              </p>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-center text-[rgba(255,255,255,0.8)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Unified Mission
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
