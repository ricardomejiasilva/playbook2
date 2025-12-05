'use client';

import { Header } from "@/components/Header";
import { ChannelDetailHero } from "@/components/ChannelDetailHero";
import { ChannelImageSection } from "@/components/ChannelImageSection";
import { ChannelMainContent } from "@/components/ChannelMainContent";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageNavigation } from "@/components/PageNavigation";
import { getNavigationInfo } from "@/types/playbookNavigation";
import svgPaths from "@/imports/svg-qrds0ro989";

export default function CFSEPage() {
    // CFSE + 11400 Logos
    const logo = (
        <div className="flex items-center gap-2">
            <div className="bg-[#1d7e5d] rounded-[8.15px] w-[98.5px] h-[98.5px] flex items-center justify-center p-[16.82px]">
                <svg width="72" height="42" viewBox="0 0 36 21" fill="none">
                    <path d={svgPaths.pf4cc2f0} fill="white" />
                </svg>
            </div>
            <div className="bg-[#f89728] rounded-[8.15px] w-[98.5px] h-[98.5px] flex items-center justify-center p-[16.82px]">
                <svg viewBox="0 0 41 11" fill="none" className="w-full h-auto">
                    <path d={svgPaths.p13cbe00} fill="white" />
                    <path d={svgPaths.p1473ee80} fill="white" />
                    <path d={svgPaths.p25265900} fill="white" />
                    <path d={svgPaths.p2b522000} fill="white" />
                    <path d={svgPaths.p13185ec0} fill="white" />
                </svg>
            </div>
        </div>
    );

    const sections = [
        {
            title: "Our Niche",
            paragraphs: [
                "CFSE and 11400 combine local market expertise with comprehensive foodservice solutions to serve regional operators and specialized segments.",
                "These channels provide dedicated support and deep product knowledge to help customers succeed in their local markets.",
            ],
        },
        {
            title: "Who We Serve",
            paragraphs: [
                "Our customer base includes:",
            ],
            list: [
                "Regional restaurant chains",
                "Institutional operators",
                "Local foodservice businesses",
                "Specialized foodservice segments",
                "Equipment-focused customers",
            ],
            highlighted: true,
        },
    ];

    const swotData = {
        strengths: [
            { title: "Local Market Knowledge", description: "Deep understanding of regional market dynamics." },
            { title: "Product Expertise", description: "Specialized knowledge in foodservice equipment and supplies." },
            { title: "Service Excellence", description: "Hands-on support and customer service." },
        ],
        weaknesses: [
            { title: "Brand Awareness", description: "Opportunity to increase visibility in key markets." },
            { title: "Digital Capabilities", description: "Room to enhance online ordering and customer experience." },
        ],
        opportunities: [
            { title: "Market Expansion", description: "Growth opportunities in adjacent territories." },
            { title: "Cross-Channel Integration", description: "Leverage Clark's multi-channel capabilities." },
        ],
        threats: [
            { title: "Local Competition", description: "Regional competitors with established relationships." },
            { title: "Market Consolidation", description: "Industry consolidation affecting customer base." },
        ],
    };

    const approachSections = [
        {
            title: "Our Approach",
            paragraphs: [
                "We combine local expertise with the resources of a national organization to deliver exceptional value and service to our customers.",
            ],
        },
    ];

    const navInfo = getNavigationInfo("cfse-11400");

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            <Header currentPage="cfse-11400" />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                <ChannelDetailHero
                    logo={logo}
                    tagline="Local Expertise Nationwide"
                />

                <ChannelImageSection />

                <ChannelMainContent
                    intro="CFSE and 11400 deliver specialized foodservice equipment and supply solutions with deep market knowledge and service excellence to regional operators."
                    sections={sections}
                    swotData={swotData}
                    approachSections={approachSections}
                    ctaDescription="Learn how CFSE and 11400 can support your foodservice operation with expert solutions and local market knowledge."
                />
            </main>

            <PageNavigation
                previousPage={navInfo.previousPage}
                nextPage={navInfo.nextPage}
            />

            <Footer />
        </div>
    );
}
