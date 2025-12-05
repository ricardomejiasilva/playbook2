'use client';

import { Header } from "@/components/Header";
import { ChannelsHero } from "@/components/ChannelsHero";
import { ChannelCards } from "@/components/ChannelCards";
import { ChannelComparisonTable } from "@/components/ChannelComparisonTable";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageNavigation } from "@/components/PageNavigation";
import { getNavigationInfo } from "@/types/playbookNavigation";

export default function ChannelsPage() {
    const navInfo = getNavigationInfo("channels-overview");

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Header currentPage="channels-overview" />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px] overflow-x-hidden w-full">
                <ChannelsHero />
                <ChannelCards />
                <ChannelComparisonTable />

                {/* Stats & Projections Section - Placeholder */}
                <section className="py-12 xs:py-16 sm:py-20 overflow-hidden bg-[#f2faf8]">
                    <div className="max-w-[1280px] mx-auto px-4 xs:px-6 sm:px-8">
                        <div className="text-center mb-10 xs:mb-12 sm:mb-16">
                            <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] xs:text-[13px] sm:text-[14px] tracking-[0.84px] xs:tracking-[0.91px] sm:tracking-[0.98px] uppercase text-[#007161] mb-3 xs:mb-4" style={{ fontVariationSettings: "'opsz' 14" }}>
                                PROJECTED GOALS
                            </p>
                            <h2 className="font-['DM_Serif_Display:Regular'] not-italic text-[28px] xs:text-[32px] sm:text-[38px] md:text-[48px] leading-tight text-slate-800 mb-3 xs:mb-4">
                                2025 Stats & 2026 Projections
                            </h2>
                            <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] leading-[24px] xs:leading-[26px] sm:leading-[28px] text-[#5b5b5c] max-w-[762px] mx-auto px-4" style={{ fontVariationSettings: "'opsz' 9" }}>
                                Looking ahead, we aim to drive steady growth through clear goals, innovation, and continuous improvement, building on our current momentum for lasting success.
                            </p>
                        </div>

                        <div className="bg-[#c4c4c4] border border-[rgba(0,0,0,0.1)] sm:border-2 rounded-[12px] xs:rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] xs:shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] h-[400px] xs:h-[500px] sm:h-[600px] md:h-[800px] lg:h-[972px] flex items-center justify-center">
                            <p className="text-[#5b5b5c] font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] xs:text-[15px] sm:text-[16px] md:text-[18px] leading-[22px] xs:leading-[24px] sm:leading-[26px] md:leading-[28px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                                Chart/Stats Visualization Coming Soon
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <PageNavigation
                previousPage={navInfo.previousPage}
                nextPage={navInfo.nextPage}
            />

            <Footer />
        </div>
    );
}
