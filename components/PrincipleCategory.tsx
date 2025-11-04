import svgPaths from "../imports/svg-iavjxaax8g";

interface Principle {
  number: number;
  title: string;
  description: string;
}

interface PrincipleCategoryProps {
  icon: React.ReactNode;
  title: string;
  principles: Principle[];
  id?: string;
}

export function PrincipleCategory({ icon, title, principles, id }: PrincipleCategoryProps) {
  return (
    <section id={id} className="bg-white py-12 md:py-16 lg:py-20 scroll-mt-[110px]">
     <div className="max-w-[1280px] mx-auto px-8">
        {/* Category Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[rgba(0,113,97,0.1)] rounded-2xl mb-6 md:mb-8">
            {icon}
          </div>
          <h2 className="font-['DM_Serif_Display'] text-[32px] sm:text-[40px] md:text-[48px] leading-tight text-slate-800 px-4">
            {title}
          </h2>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="bg-white border-2 border-[rgba(0,0,0,0.08)] rounded-2xl p-6 lg:p-8 w-full h-auto"
            >
              {/* Number Badge */}
              <div className="w-12 h-12 bg-[rgba(0,113,97,0.1)] rounded-2xl flex items-center justify-center mb-4">
                <span className="font-['DM_Sans',sans-serif] text-[18px] font-semibold text-[#007161]">
                  {principle.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-['DM_Serif_Display'] text-[28px] lg:text-[32px] leading-tight text-slate-800 mb-4">
                {principle.title}
              </h3>

              {/* Description */}
              <p className="font-['DM_Sans',sans-serif] font-thin text-[15px] lg:text-[16px] leading-[1.65] text-[#5b5b5c]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
