import { Header } from "./components/Header";
import { ChannelsHero } from "./components/ChannelsHero";
import { ChannelCards } from "./components/ChannelCards";
import { ChannelComparisonTable } from "./components/ChannelComparisonTable";
import { Footer } from "./components/Footer";
import { Breadcrumb } from "./components/Breadcrumb";
import { PageNavigation } from "./components/PageNavigation";
import { PageType } from "./types/navigation";
import { getNavigationInfo } from "./types/playbookNavigation";

interface ChannelsPageProps {
  onNavigate: (page: PageType) => void;
}

export default function ChannelsPage({ onNavigate }: ChannelsPageProps) {
  const navInfo = getNavigationInfo("channels-overview");
  
  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} currentPage="channels-overview" />
      <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />
      
      <main className="pt-[110px]">
        <ChannelsHero />
        <ChannelCards onNavigate={onNavigate} />
        <ChannelComparisonTable />
        
        {/* Stats & Projections Section - Placeholder */}
        <section className="bg-white py-20">
          <div className="max-w-[1280px] mx-auto px-8">
            <div className="text-center mb-16">
              <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] tracking-[0.98px] uppercase text-[#007161] mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
                PROJECTED GOALS
              </p>
              <h2 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[48px] leading-[48px] text-slate-800 mb-4">
                2025 Stats & 2026 Projections
              </h2>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px] text-[#5b5b5c] max-w-[762px] mx-auto" style={{ fontVariationSettings: "'opsz' 9" }}>
                Looking ahead, we aim to drive steady growth through clear goals, innovation, and continuous improvement, building on our current momentum for lasting success.
              </p>
            </div>

            <div className="bg-[#c4c4c4] border-2 border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] h-[972px] flex items-center justify-center">
              <p className="text-[#5b5b5c] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Chart/Stats Visualization Coming Soon
              </p>
            </div>
          </div>
        </section>
      </main>

      <PageNavigation
        previousPage={navInfo.previousPage}
        nextPage={navInfo.nextPage}
        onNavigate={onNavigate}
      />

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
