import { ReactNode } from "react";

interface ChannelDetailHeroProps {
  logo: ReactNode;
  tagline: string;
}

export function ChannelDetailHero({ logo, tagline }: ChannelDetailHeroProps) {
  return (
    <div className="flex min-h-[250px] xs:min-h-[300px] sm:min-h-[350px] md:h-[384px] flex-col items-center pt-16 xs:pt-20 sm:pt-24 pb-[200px] xs:pb-[250px] sm:pb-[300px] w-full bg-gradient-to-br from-[rgba(0,113,97,0.1)] to-[rgba(230,247,243,0.3)] overflow-hidden">
      {/* Logo */}
      <div className="mb-4 xs:mb-5 sm:mb-6 px-4">
        {logo}
      </div>
      
      {/* Tagline */}
      <div className="max-w-[896px] w-full px-4 xs:px-6 sm:px-8">
        <p className="font-['DM_Sans',sans-serif] font-thin leading-[24px] xs:leading-[28px] sm:leading-[32px] text-[#5b5b5c] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] text-center">
          {tagline}
        </p>
      </div>
    </div>
  );
}
