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
    <section id={id} className="bg-white py-20 scroll-mt-[110px]">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Category Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[rgba(0,113,97,0.1)] rounded-2xl mb-8">
            {icon}
          </div>
          <h2 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[48px] leading-[48px] text-slate-800">
            {title}
          </h2>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="bg-white border-2 border-[rgba(0,0,0,0.1)] rounded-2xl p-6"
            >
              {/* Number & Title */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[rgba(0,113,97,0.1)] rounded-2xl flex items-center justify-center">
                  <span className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px] text-[#007161]" style={{ fontVariationSettings: "'opsz' 9" }}>
                    {principle.number}
                  </span>
                </div>
                <h3 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800">
                  {principle.title}
                </h3>
              </div>

              {/* Description */}
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[26px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 9" }}>
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
