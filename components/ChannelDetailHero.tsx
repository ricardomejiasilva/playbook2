import { ReactNode } from "react";

interface ChannelDetailHeroProps {
  logo: ReactNode;
  tagline: string;
}

export function ChannelDetailHero({ logo, tagline }: ChannelDetailHeroProps) {
  return (
    <div className="flex flex-col items-center pt-[112px] pb-8 w-full">
      {/* Logo */}
      <div className="mb-8">
        {logo}
      </div>
      
      {/* Tagline */}
      <div className="max-w-[896px] w-full">
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[32px] text-[#5b5b5c] text-[24px] text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
          {tagline}
        </p>
      </div>
    </div>
  );
}
