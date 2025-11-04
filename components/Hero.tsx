import { ImageWithFallback } from "./figma/ImageWithFallback";
import svgPaths from "../imports/svg-oe020zn4p1";
import { PageType } from "../types/navigation";

interface HeroProps {
  onNavigate?: (page: PageType) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden flex items-center justify-center bg-[linear-gradient(135deg,rgba(230,247,243,0.3)_0%,white_40%,rgba(0,113,97,0.3)_100%)] min-h-[500px] xs:min-h-[550px] sm:min-h-[650px] md:min-h-[700px] lg:min-h-[800px] py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20">
      {/* Background blur effects */}
      <div className="pointer-events-none absolute left-[-80px] xs:left-[-100px] sm:left-[-150px] bottom-[-60px] xs:bottom-[-80px] sm:bottom-[-120px] size-[250px] xs:size-[300px] sm:size-[400px] lg:size-[500px] bg-[#007161]/30 blur-[80px] xs:blur-[100px] sm:blur-[150px] rounded-full" />

      <div className="max-w-[1280px] mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xs:gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Content Container */}
          <div className="space-y-4 xs:space-y-5 sm:space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Heading */}
            <div >
              <h1 className="font-['DM_Serif_Display:Regular'] leading-none text-[42px] xs:text-[48px] sm:text-[60px] md:text-[72px] lg:text-[96px] text-slate-800">
                Clark
              </h1>
              <h2 className="font-['DM_Serif_Display:Regular'] leading-none text-[42px] xs:text-[48px] sm:text-[60px] md:text-[72px] lg:text-[96px] text-[#007161]">
                Playbook
              </h2>
            </div>

            {/* Paragraph */}
            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[24px] xs:leading-[26px] sm:leading-[30px] md:leading-[34px] lg:leading-[39px] text-[#5b5b5c] text-[16px] xs:text-[17px] sm:text-[18px] md:text-[20px] lg:text-[24px] max-w-[576px] mx-auto lg:mx-0 px-2 xs:px-0" style={{ fontVariationSettings: "'opsz' 9" }}>
              This playbook is your guide to understanding our strategic framework, core values, and how we work together to deliver exceptional value to our customers.
            </p>

            {/* Buttons Container */}
            <div className="flex flex-row xs:flex-row gap-3 xs:gap-4 justify-center lg:justify-start px-2 xs:px-0">
              {/* Primary Button */}
              <button
                onClick={() => onNavigate?.("core-initiatives-overview")}
                className="bg-[#007161] h-[42px] xs:h-[44px] sm:h-[40px] rounded-[8px] px-3 xs:px-4 cursor-pointer hover:bg-[#006151] transition-colors flex items-center justify-center gap-2 group w-[200px] xs:w-auto"
              >
                <span className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[18px] xs:leading-[20px] text-[13px] xs:text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
                  View 2026 Initiatives
                </span>
                <svg className="size-[14px] xs:size-[16px] group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 16 16">
                  <path d="M3.33333 8H12.6667" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  <path d={svgPaths.p1d405500} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                </svg>
              </button>

              {/* Secondary Button */}
              <button
                onClick={() => onNavigate?.("core-values")}
                className="bg-white h-[42px] xs:h-[44px] sm:h-[40px] rounded-[8px] px-4 xs:px-6 cursor-pointer hover:bg-gray-50 transition-colors border border-[rgba(0,0,0,0.1)] flex items-center justify-center w-[174px] xs:w-auto"
              >
                <span className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[18px] xs:leading-[20px] text-[13px] xs:text-[14px] text-slate-800 whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Explore Our Values
                </span>
              </button>
            </div>
          </div>

          {/* Right Images Container */}
          <div className="relative h-[320px] xs:h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] order-1 lg:order-2">
            {/* Blur elements */}
            <div className="absolute bg-[rgba(0,113,97,0.2)] blur-2xl xs:blur-3xl filter right-[10%] bottom-[10%] size-[60px] xs:size-[80px] sm:size-[96px] lg:size-[128px] rounded-full" />
            <div className="absolute bg-[rgba(94,238,160,0.3)] blur-xl xs:blur-2xl filter left-[20%] sm:left-[30%] top-[40%] size-[48px] xs:size-[64px] sm:size-[80px] lg:size-[96px] rounded-full" />

            {/* Main image */}
            <div className="absolute right-0 top-0 w-[60%] xs:w-[62%] sm:w-[65%] lg:w-[70%] h-[50%] xs:h-[52%] sm:h-[55%] rounded-[10px] xs:rounded-[12px] sm:rounded-[16px] overflow-hidden">
              <div className="box-border content-stretch flex flex-col h-full items-start overflow-clip p-[2px] xs:p-[3px] sm:p-[4px] relative rounded-[inherit] w-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708401395376-048193c297ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwa2l0Y2hlbiUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjE3Njc2NzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Restaurant kitchen equipment"
                  className="h-full w-full object-cover"
                />
              </div>
              <div aria-hidden="true" className="absolute border-[2px] xs:border-[3px] sm:border-4 border-solid border-white inset-0 pointer-events-none rounded-[10px] xs:rounded-[12px] sm:rounded-[16px] shadow-[0px_15px_30px_-8px_rgba(0,0,0,0.2)] xs:shadow-[0px_20px_40px_-10px_rgba(0,0,0,0.25)]" />
            </div>

            {/* Bottom left image */}
            <div className="absolute left-0 bottom-0 w-[55%] xs:w-[56%] sm:w-[58%] lg:w-[60%] h-[42%] xs:h-[43%] sm:h-[45%] rounded-[10px] xs:rounded-[12px] sm:rounded-[16px] overflow-hidden">
              <div className="box-border content-stretch flex flex-col h-full items-start overflow-clip p-[2px] xs:p-[3px] sm:p-[4px] relative rounded-[inherit] w-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1707301280380-56f7e7a00aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW13b3JrJTIwbWVldGluZ3xlbnwxfHx8fDE3NjE3NDI5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business teamwork"
                  className="h-full w-full object-cover"
                />
              </div>
              <div aria-hidden="true" className="absolute border-[2px] xs:border-[3px] sm:border-4 border-solid border-white inset-0 pointer-events-none rounded-[10px] xs:rounded-[12px] sm:rounded-[16px] shadow-[0px_15px_30px_-8px_rgba(0,0,0,0.2)] xs:shadow-[0px_20px_40px_-10px_rgba(0,0,0,0.25)]" />
            </div>

            {/* Small top left image */}
            <div className="absolute left-[5%] top-[12%] xs:top-[11%] sm:top-[10%] w-[32%] xs:w-[33%] sm:w-[35%] h-[26%] xs:h-[27%] sm:h-[28%] rounded-[8px] xs:rounded-[10px] sm:rounded-[12px] lg:rounded-[16px] overflow-hidden">
              <div className="box-border content-stretch flex flex-col h-full items-start overflow-clip p-[1.5px] xs:p-[2px] sm:p-[3px] lg:p-[4px] relative rounded-[inherit] w-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1756158452957-cb6807d37d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwZm9vZHNlcnZpY2V8ZW58MXx8fHwxNzYxNzY3NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Commercial foodservice"
                  className="h-full w-full object-cover"
                />
              </div>
              <div aria-hidden="true" className="absolute border-[1.5px] xs:border-[2px] sm:border-[3px] lg:border-4 border-solid border-white inset-0 pointer-events-none rounded-[8px] xs:rounded-[10px] sm:rounded-[12px] lg:rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] xs:shadow-[0px_15px_20px_-5px_rgba(0,0,0,0.1)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
