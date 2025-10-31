import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PageType, getPageTitle } from "./types/navigation";

interface PlaceholderPageProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export default function PlaceholderPage({ currentPage, onNavigate }: PlaceholderPageProps) {
  const pageTitle = getPageTitle(currentPage);

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} currentPage={currentPage} />
      
      <main className="pt-[65px]">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#007161] to-[#005a4d] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-8 py-32">
            <div className="max-w-[768px]">
              {/* Badge */}
              <div className="inline-block mb-10">
                <div className="bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.3)] rounded-lg px-[9px] py-[3px]">
                  <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
                    Coming Soon
                  </p>
                </div>
              </div>

              {/* Heading */}
              <h1 className="mb-8 font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[56px] leading-[56px] text-white">
                {pageTitle}
              </h1>

              {/* Paragraph */}
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[20px] leading-[28px] text-[rgba(255,255,255,0.9)]" style={{ fontVariationSettings: "'opsz' 9" }}>
                This page is currently under construction. Check back soon for detailed information about {pageTitle ? pageTitle.toLowerCase() : "this section"}.
              </p>

              {/* Back Button */}
              <button
                onClick={() => onNavigate("home")}
                className="mt-8 bg-white text-[#007161] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px]"
                style={{ fontVariationSettings: "'opsz' 14" }}
              >
                Back to Home
              </button>
            </div>
          </div>
        </section>

        {/* Content Placeholder */}
        <section className="bg-white py-20">
          <div className="max-w-[1280px] mx-auto px-8">
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-[#007161]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#007161]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-[#5b5b5c] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Content for this section will be added soon.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
