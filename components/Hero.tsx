import { ImageWithFallback } from "./figma/ImageWithFallback";
import svgPaths from "../imports/svg-oe020zn4p1";
import { PageType } from "../types/navigation";

interface HeroProps {
  onNavigate?: (page: PageType) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative bg-white overflow-hidden flex items-center justify-center">
      <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative shrink-0">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center left-[381.7px] top-[172px]">
          <div className="h-[600px] relative shrink-0 w-[1280px] mt-[45px] mr-[0px] mb-[0px] ml-[0px]">
            {/* Left Content Container */}
            <div className="absolute h-[519.188px] left-0 top-[40.41px] w-[733.328px]">
              {/* Heading */}
              <div className="absolute h-[211.188px] left-0 top-0 w-[733.328px]">
                <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[105.6px] left-0 not-italic text-[96px] text-nowrap text-slate-800 top-px whitespace-pre">
                  Clark
                </p>
                <div className="absolute content-stretch flex h-[131px] items-start left-0 top-[92.59px] w-[394.188px]">
                  <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[105.6px] not-italic relative shrink-0 text-[#007161] text-[96px] text-nowrap whitespace-pre">
                    Playbook
                  </p>
                </div>
              </div>

              {/* Paragraph */}
              <div className="absolute h-[156px] left-0 top-[243.19px] w-[576px]">
                <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[39px] left-0 text-[#5b5b5c] text-[24px] top-0 w-[566px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                  This playbook is your guide to understanding our strategic framework, core values, and how we work together to deliver exceptional value to our customers.
                </p>
              </div>

              {/* Buttons Container */}
              <div className="absolute h-[40px] left-0 top-[431.19px] w-[733.328px]">
                {/* Primary Button */}
                <button 
                  onClick={() => onNavigate?.("core-initiatives-overview")}
                  className="absolute bg-[#007161] h-[40px] left-0 rounded-[8px] top-0 w-[200.969px] cursor-pointer hover:bg-[#006151] transition-colors"
                >
                  <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[14px] text-nowrap text-white top-[10px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
                    View 2026 Initiatives
                  </p>
                  <div className="absolute left-[168.97px] size-[16px] top-[12px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                      <g>
                        <path d="M3.33333 8H12.6667" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                        <path d={svgPaths.p1d405500} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </g>
                    </svg>
                  </div>
                </button>

                {/* Secondary Button */}
                <button 
                  onClick={() => onNavigate?.("core-values")}
                  className="absolute bg-white box-border content-stretch flex gap-[8px] h-[40px] items-center justify-center left-[216.97px] px-[25px] py-px rounded-[8px] top-0 w-[174.031px] cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
                    Explore Our Values
                  </p>
                </button>
              </div>
            </div>

            {/* Right Images Container */}
            <div className="absolute h-[600px] left-[765.33px] top-0 w-[514.672px]">
              {/* Blur elements */}
              <div className="absolute bg-[rgba(0,113,97,0.2)] blur-3xl filter left-[360.95px] rounded-[3.35544e+07px] size-[128px] top-[352px]" />
              <div className="absolute bg-[rgba(94,238,160,0.3)] blur-2xl filter left-[154.39px] rounded-[3.35544e+07px] size-[96px] top-[240px]" />

              {/* Main image */}
              <div className="absolute bg-[rgba(255,255,255,0)] h-[330px] left-[154.41px] rounded-[16px] top-0 w-[360.266px]">
                <div className="box-border content-stretch flex flex-col h-[330px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[360.266px]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1708401395376-048193c297ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwa2l0Y2hlbiUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjE3Njc2NzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Restaurant kitchen equipment"
                    className="h-[322px] shrink-0 w-full object-cover"
                  />
                </div>
                <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
              </div>

              {/* Bottom left image */}
              <div className="absolute bg-[rgba(255,255,255,0)] h-[270px] left-0 rounded-[16px] top-[330px] w-[308.797px]">
                <div className="box-border content-stretch flex flex-col h-[270px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[308.797px]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1707301280380-56f7e7a00aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW13b3JrJTIwbWVldGluZ3xlbnwxfHx8fDE3NjE3NDI5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Business teamwork"
                    className="h-[262px] shrink-0 w-full object-cover"
                  />
                </div>
                <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
              </div>

              {/* Small top right image */}
              <div className="absolute bg-[rgba(255,255,255,0)] h-[168px] left-[25.72px] rounded-[16px] top-[60px] w-[180.125px]">
                <div className="box-border content-stretch flex flex-col h-[168px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[180.125px]">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1756158452957-cb6807d37d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwZm9vZHNlcnZpY2V8ZW58MXx8fHwxNzYxNzY3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Commercial foodservice"
                    className="h-[160px] shrink-0 w-full object-cover"
                  />
                </div>
                <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
