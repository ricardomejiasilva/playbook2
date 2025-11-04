import svgPaths from "../imports/svg-iavjxaax8g";

const traits = [
  {
    icon: (
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g>
          <path d={svgPaths.p1dee4500} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1fa92f00} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p230c5e00} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    ),
    title: "Hungry",
    description: "Leaders are self-motivated and driven, always seeking to do more and achieve greater results. They have an insatiable desire to learn, grow, and make an impact."
  },
  {
    icon: (
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g>
          <path d={svgPaths.p27a3200} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3c1b880} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p16bbf900} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p2ee517c0} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    ),
    title: "Humble",
    description: "Leaders lack excessive ego, sharing credit freely and defining success collectively. They prioritize the team's achievements over personal recognition."
  },
  {
    icon: (
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g>
          <path d={svgPaths.p18cb7e80} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p26c56780} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    ),
    title: "Smart",
    description: "Leaders demonstrate emotional intelligence, understanding people and navigating interpersonal dynamics effectively. They know how to connect with others and build strong relationships."
  }
];

export function LeadershipTraits() {
  return (
    <section className="bg-whitepy-12 md:py-16 lg:py-20">
     <div className="max-w-[1280px] mx-auto px-8">
        {/* Section Header */}
        <div className="mb-10 md:mb-12 lg:mb-16">
          <p className="font-['DM_Sans',sans-serif] font-medium text-[12px] sm:text-[13px] md:text-[14px] tracking-[1px] uppercase text-[#007161] mb-4 md:mb-6">
            Leadership Excellence
          </p>
          <h2 className="font-['DM_Serif_Display'] text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] leading-tight text-slate-800 mb-4 md:mb-6">
            Essential Leadership Traits
          </h2>
          <p className="font-['DM_Sans',sans-serif] font-thin text-[16px] sm:text-[17px] md:text-[18px] leading-[1.65] text-[#5b5b5c] max-w-[754px]">
            Hungry, Humble, and People Smart—these three traits are particularly important for people leaders at Clark Associates, embodying the qualities that drive effective leadership and team success.
          </p>
        </div>

        {/* Traits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {traits.map((trait) => (
            <div
              key={trait.title}
              className="bg-white border border-[rgba(0,0,0,0.12)] rounded-2xl p-6 sm:p-7 md:p-8 hover:shadow-md transition-shadow"
            >
              {/* Icon */}
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[rgba(0,113,97,0.08)] rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                <div className="w-7 h-7 md:w-8 md:h-8">
                  {trait.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-['DM_Serif_Display'] text-[28px] sm:text-[30px] md:text-[32px] leading-tight text-slate-800 mb-3 md:mb-4">
                {trait.title}
              </h3>

              {/* Description */}
              <p className="font-['DM_Sans',sans-serif] font-thin text-[15px] md:text-[16px] leading-[1.6] text-[#5b5b5c]">
                {trait.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
