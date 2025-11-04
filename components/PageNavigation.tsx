import { ChevronLeft, ChevronRight, ArrowUp } from "lucide-react";
import { PageType } from "../types/navigation";
import { useEffect, useState } from "react";

interface PageNavigationProps {
  previousPage?: {
    label: string;
    page: PageType;
  };
  nextPage?: {
    label: string;
    page: PageType;
  };
  onNavigate: (page: PageType) => void;
}

export function PageNavigation({ previousPage, nextPage, onNavigate }: PageNavigationProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom Navigation */}
      <div className="bg-[rgba(241,245,249,0.5)] border-t border-[rgba(0,0,0,0.1)] m-[0px]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Previous Page */}
            {previousPage ? (
              <button
                onClick={() => onNavigate(previousPage.page)}
                className="group flex items-center gap-3 bg-white border border-[rgba(0,0,0,0.1)] rounded-[10px] px-6 py-4 hover:border-[#007161] hover:bg-[rgba(0,113,97,0.02)] transition-all flex-1 max-w-[400px]"
              >
                <div className="bg-[#007161] rounded-full p-2 group-hover:bg-[#005a4d] transition-colors">
                  <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[12px] text-[#5b5b5c] mb-1" style={{ fontVariationSettings: "'opsz' 9" }}>
                    Previous
                  </p>
                  <p className="font-['DM_Sans:Medium',sans-serif] text-[16px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                    {previousPage.label}
                  </p>
                </div>
              </button>
            ) : (
              <div className="flex-1 max-w-[400px]" />
            )}

            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="bg-white border border-[rgba(0,0,0,0.1)] rounded-full p-3 hover:border-[#007161] hover:bg-[rgba(0,113,97,0.02)] transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-[#007161]" strokeWidth={2} />
            </button>

            {/* Next Page */}
            {nextPage ? (
              <button
                onClick={() => onNavigate(nextPage.page)}
                className="group flex items-center gap-3 bg-white border border-[rgba(0,0,0,0.1)] rounded-[10px] px-6 py-4 hover:border-[#007161] hover:bg-[rgba(0,113,97,0.02)] transition-all flex-1 max-w-[400px]"
              >
                <div className="text-right flex-1">
                  <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[12px] text-[#5b5b5c] mb-1" style={{ fontVariationSettings: "'opsz' 9" }}>
                    Next
                  </p>
                  <p className="font-['DM_Sans:Medium',sans-serif] text-[16px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                    {nextPage.label}
                  </p>
                </div>
                <div className="bg-[#007161] rounded-full p-2 group-hover:bg-[#005a4d] transition-colors">
                  <ChevronRight className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
              </button>
            ) : (
              <div className="flex-1 max-w-[400px]" />
            )}
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#007161] text-white rounded-full p-3 shadow-lg hover:bg-[#005a4d] transition-all z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" strokeWidth={2} />
        </button>
      )}
    </>
  );
}
