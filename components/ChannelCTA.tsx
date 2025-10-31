interface ChannelCTAProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function ChannelCTA({
  title = "Ready to Learn More?",
  description = "Discover how Clark National Accounts can help your operation succeed. Connect with our team to explore solutions tailored to your specific needs.",
  primaryButtonText = "Contact Our Team",
  secondaryButtonText = "View Resources",
  onPrimaryClick,
  onSecondaryClick,
}: ChannelCTAProps) {
  return (
    <section className="bg-white flex justify-center">
      <div className="w-[768px]">
        <div className="bg-[rgba(0,113,97,0.05)] h-[268px] relative rounded-[16px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-2 border-[rgba(0,113,97,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
          <div className="size-full">
            <div className="box-border flex flex-col h-[268px] items-start pb-[2px] pt-[50px] px-[50px] relative w-full">
              <div className="flex flex-col gap-[16px] h-[168px] items-start relative shrink-0 w-full">
                {/* Heading */}
                <div className="h-[32px] relative shrink-0 w-full">
                  <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                    {title}
                  </p>
                </div>
                
                {/* Description */}
                <div className="h-[56px] relative shrink-0 w-full">
                  <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#5b5b5c] text-[18px] top-0 w-[622px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                    {description}
                  </p>
                </div>

                {/* Buttons Container */}
                <div className="h-[40px] relative shrink-0 w-full">
                  {/* Primary Button */}
                  <button
                    onClick={onPrimaryClick}
                    className="absolute bg-[#007161] box-border flex gap-[8px] h-[40px] items-center justify-center left-0 px-[24px] py-0 rounded-[8px] top-0"
                  >
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {primaryButtonText}
                    </p>
                  </button>
                  
                  {/* Secondary Button */}
                  <button
                    onClick={onSecondaryClick}
                    className="absolute bg-white box-border flex gap-[8px] h-[40px] items-center justify-center left-[184.84px] px-[25px] py-px rounded-[8px] top-0"
                  >
                    <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
                      {secondaryButtonText}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
