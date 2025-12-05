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

export default function WebstaurantStorePage() {
    // WebstaurantStore Logo
    const logo = (
        <svg width="100" height="100" viewBox="0 0 50 50" fill="none">
            <path d={svgPaths.pf57d500} fill="#4C9C2E" />
            <path d={svgPaths.p38bc6800} fill="#4C9C2E" />
            <path d={svgPaths.p14e64700} fill="#4C9C2E" />
            <path d={svgPaths.p1eb50900} fill="#4C9C2E" />
            <path d={svgPaths.p21b46600} fill="white" />
        </svg>
    );

    const sections = [
        {
            title: "Our Niche",
            paragraphs: [
                "WebstaurantStore is the leading e-commerce platform for restaurant supplies and equipment, serving foodservice professionals nationwide with an extensive catalog and competitive pricing.",
                "We combine the convenience of online shopping with fast shipping and comprehensive product selection to meet the needs of any foodservice operation.",
            ],
        },
        {
            title: "Who We Serve",
            paragraphs: [
                "Our platform serves all segments of the foodservice industry:",
            ],
            list: [
                "Restaurants of all types and sizes",
                "Bars and beverage operations",
                "Hotels and hospitality",
                "Healthcare and institutional dining",
                "Catering and event services",
            ],
            highlighted: true,
        },
    ];

    const swotData = {
        strengths: [
            { title: "Extensive Catalog", description: "Comprehensive product selection covering all foodservice needs." },
            { title: "Competitive Pricing", description: "Volume-based pricing advantages and daily deals." },
            { title: "Fast Shipping", description: "Efficient logistics and nationwide distribution network." },
            { title: "Digital Platform", description: "Advanced e-commerce capabilities and user experience." },
        ],
        weaknesses: [
            { title: "Limited Personal Touch", description: "Less direct customer interaction compared to retail or sales channels." },
            { title: "Product Complexity", description: "Challenge of presenting technical products online effectively." },
        ],
        opportunities: [
            { title: "Market Growth", description: "E-commerce adoption continuing to accelerate in foodservice." },
            { title: "Technology Enhancement", description: "AI and personalization to improve customer experience." },
            { title: "Category Expansion", description: "New product categories and exclusive offerings." },
        ],
        threats: [
            { title: "E-commerce Competition", description: "Major online retailers entering foodservice space." },
            { title: "Shipping Costs", description: "Rising logistics costs affecting margins and pricing." },
            { title: "Customer Expectations", description: "Increasing demands for faster delivery and lower prices." },
        ],
    };

    const approachSections = [
        {
            title: "Our Approach",
            paragraphs: [
                "We leverage technology and operational excellence to provide the best online shopping experience for foodservice professionals, combining extensive selection with competitive pricing and fast delivery.",
            ],
        },
    ];

    const navInfo = getNavigationInfo("webstaurant-store");

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            <Header currentPage="webstaurant-store" />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                <ChannelDetailHero
                    logo={logo}
                    tagline="E-Commerce Excellence for Foodservice"
                />

                <ChannelImageSection />

                <ChannelMainContent
                    intro="WebstaurantStore delivers comprehensive restaurant supplies and equipment through our leading e-commerce platform, offering extensive selection, competitive pricing, and fast nationwide shipping."
                    sections={sections}
                    swotData={swotData}
                    approachSections={approachSections}
                    ctaDescription="Explore our extensive catalog and experience the convenience of shopping WebstaurantStore for all your foodservice needs."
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
