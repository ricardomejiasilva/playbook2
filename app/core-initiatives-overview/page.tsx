'use client';

import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageNavigation } from "@/components/PageNavigation";
import { PageType } from "@/types/navigation";
import { getNavigationInfo } from "@/types/playbookNavigation";
import { ChevronRight, TrendingDown, Users, TrendingUp, Target, Star } from "lucide-react";

export default function CoreInitiativesPage() {
    const initiatives = [
        {
            id: 1,
            badge: "Initiative 1 of 3",
            title: "Lowering Our Cost to Serve",
            description: "Strategic initiatives focused on operational efficiency, distribution optimization, and AI-powered automation",
            icon: TrendingDown,
            iconBg: "#edf4ff",
            iconColor: "#2B7FFF",
            page: "lowering-cost-to-serve" as PageType,
            programs: [
                "Distribution Optimization & DC Initiatives",
                "Clark AI & Automation",
                "Category Management & Spend Controls"
            ]
        },
        {
            id: 2,
            badge: "Initiative 2 of 3",
            title: "Elevate Our Customer Experience",
            description: "Comprehensive programs to enhance service quality, reduce delivery times, and modernize our merchant organization",
            icon: Star,
            iconBg: "#f9f1ff",
            iconColor: "#AD46FF",
            page: "elevate-customer-experience" as PageType,
            programs: [
                "Click to Door",
                "Quality Assurance",
                "Modern Merchant Organization"
            ]
        },
        {
            id: 3,
            badge: "Initiative 3 of 3",
            title: "Pursue Obtainable Markets",
            description: "Strategic expansion initiatives targeting new markets, channels, and product categories",
            icon: TrendingUp,
            iconBg: "#e9faef",
            iconColor: "#00C950",
            page: "pursue-obtainable-markets" as PageType,
            programs: [
                "Channel Expansion Initiatives",
                "Catalog Initiatives"
            ]
        }
    ];

    const navInfo = getNavigationInfo("core-initiatives-overview");

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            <Header currentPage="core-initiatives-overview" />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                {/* Hero Section with Gradient Background */}
                <div className="relative bg-gradient-to-b from-[#007161] to-[#00a389] overflow-hidden">
                    {/* Decorative background elements */}
                    <div className="absolute h-[657px] left-0 opacity-10 top-0 w-[2044px]">
                        <div className="absolute bg-white blur-3xl filter left-[40px] rounded-[3.35544e+07px] size-[288px] top-[80px]" />
                        <div className="absolute bg-white blur-3xl filter left-[1580px] rounded-[3.35544e+07px] size-[384px] top-[233px]" />
                        <div className="absolute bg-[rgba(255,255,255,0.3)] blur-3xl filter left-[722px] rounded-[3.35544e+07px] size-[600px] top-[28.5px]" />
                    </div>

                    {/* Hero Content */}
                    <div className="relative max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-8 pt-[128px] pb-[128px]">
                        {/* Badges */}
                        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
                            <div className="bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.2)] rounded-full px-[21px] py-1 flex items-center gap-2">
                                <Target className="w-5 h-5 text-white" />
                                <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[14px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    Strategic Focus
                                </span>
                            </div>
                            <div className="bg-[rgba(255,255,255,0.3)] h-6 w-px" />
                            <div className="bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.2)] rounded-full px-[21px] py-1">
                                <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[14px] text-white" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    2026
                                </span>
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="font-['DM_Serif_Display:Regular'] text-[56px] leading-[56px] text-white text-center mb-6">
                            Core Initiatives
                        </h1>

                        {/* Progress indicator */}
                        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
                            <div className="bg-gradient-to-r from-[rgba(0,0,0,0)] to-[rgba(255,255,255,0.5)] h-px w-16" />
                            <div className="flex items-center gap-1.5">
                                <div className="bg-white rounded-full w-2 h-2" />
                                <div className="bg-[rgba(255,255,255,0.6)] rounded-full w-2 h-2" />
                                <div className="bg-[rgba(255,255,255,0.3)] rounded-full w-2 h-2 flex-1" />
                            </div>
                            <div className="bg-gradient-to-l from-[rgba(0,0,0,0)] to-[rgba(255,255,255,0.5)] h-px w-16" />
                        </div>

                        {/* Description */}
                        <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[20px] font-thin leading-[32.5px] text-[rgba(255,255,255,0.95)] text-center max-w-[734px] mx-auto mb-12" style={{ fontVariationSettings: "'opsz' 9" }}>
                            Three strategic pillars driving operational excellence, customer satisfaction, and sustainable growth across Clark Associates.
                        </p>

                        {/* Initiative Pills */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[768px] mx-auto">
                            <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] pt-[25px] pb-1">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    <TrendingDown className="w-5 h-5 text-white opacity-90" strokeWidth={1.67} />
                                    <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[30px] leading-[36px] text-white text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                        01
                                    </span>
                                </div>
                                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] leading-[20px] text-[rgba(255,255,255,0.8)] text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    Cost to Serve
                                </p>
                            </div>
                            <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] pt-[25px] pb-1">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    <Star className="w-5 h-5 text-white opacity-90" strokeWidth={1.67} />
                                    <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[30px] leading-[36px] text-white text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                        02
                                    </span>
                                </div>
                                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] leading-[20px] text-[rgba(255,255,255,0.8)] text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    Customer Experience
                                </p>
                            </div>
                            <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-[14px] px-[25px] pt-[25px] pb-1">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    <TrendingUp className="w-5 h-5 text-white opacity-90" strokeWidth={1.67} />
                                    <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[30px] leading-[36px] text-white text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                        03
                                    </span>
                                </div>
                                <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] leading-[20px] text-[rgba(255,255,255,0.8)] text-center" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    Obtainable Markets
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Section Header */}
                    <div className="mb-12">
                        <p className="font-['DM_Sans:Medium',sans-serif] text-[14px] leading-[18px] text-[#007161] tracking-[0.98px] uppercase mb-[34px]" style={{ fontVariationSettings: "'opsz' 14" }}>
                            2026 Strategy
                        </p>
                        <h2 className="font-['DM_Serif_Display:Regular'] text-[48px] leading-[48px] text-slate-800 mb-[16px]">
                            Our Strategic Priorities
                        </h2>
                        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[18px] leading-[28px] text-[#5b5b5c] max-w-[714px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                            Each initiative represents a critical focus area with specific programs and department contributions that drive measurable impact across the organization.
                        </p>
                    </div>

                    {/* Initiative Cards */}
                    <div className="flex flex-col gap-8 mb-12">
                        {initiatives.map((initiative) => (
                            <div key={initiative.id} className="bg-white border-2 border-[rgba(0,0,0,0.1)] rounded-[14px] p-[26px]">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div className="flex-1">
                                        {/* Icon and Title */}
                                        <div className="flex items-center gap-4 mb-4">
                                            <div
                                                className="w-14 h-14 rounded-[14px] flex items-center justify-center"
                                                style={{ backgroundColor: initiative.iconBg }}
                                            >
                                                <initiative.icon
                                                    className="w-7 h-7"
                                                    style={{ color: initiative.iconColor }}
                                                    strokeWidth={2.33}
                                                />
                                            </div>
                                            <div>
                                                <div className="border border-[rgba(0,0,0,0.1)] rounded-[8px] px-[9px] py-[3px] inline-block mb-2">
                                                    <span className="font-['DM_Sans:Medium',sans-serif] text-[12px] leading-[16px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                                                        {initiative.badge}
                                                    </span>
                                                </div>
                                                <h3 className="font-['DM_Sans:Bold',sans-serif] font-bold text-[24px] leading-[24px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                                                    {initiative.title}
                                                </h3>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[16px] leading-[24px] text-[#5b5b5c] mb-4" style={{ fontVariationSettings: "'opsz' 9" }}>
                                            {initiative.description}
                                        </p>

                                        {/* Key Programs */}
                                        <div className="mb-0">
                                            <p className="font-['DM_Sans:Medium',sans-serif] text-[14px] leading-[20px] text-[#5b5b5c] tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
                                                Key Programs:
                                            </p>
                                            <div className="flex flex-col gap-2">
                                                {initiative.programs.map((program, idx) => (
                                                    <div key={idx} className="flex items-center gap-2">
                                                        <ChevronRight className="w-4 h-4 text-[#007161]" strokeWidth={1.33} />
                                                        <span className="font-['DM_Sans:9pt_Regular',sans-serif] text-[14px] leading-[20px] text-slate-800" style={{ fontVariationSettings: "'opsz' 9" }}>
                                                            {program}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* View Details Button */}
                                    <Link
                                        href={`/${initiative.page}`}
                                        className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] h-[36px] px-[13px] flex items-center gap-2 ml-4 hover:bg-slate-50 transition-colors"
                                    >
                                        <span className="font-['DM_Sans:Medium',sans-serif] text-[14px] leading-[20px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                                            View Details
                                        </span>
                                        <ChevronRight className="w-4 h-4 text-slate-800" strokeWidth={1.33} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* How Initiatives Work Section */}
                    <div className="bg-[rgba(241,245,249,0.5)] border-2 border-[rgba(0,0,0,0.1)] rounded-[14px] px-4 sm:px-6 lg:px-8 py-12">
                        <h2 className="font-['DM_Serif_Display:Regular'] text-[32px] leading-[32px] text-slate-800 mb-4">
                            How Initiatives Work
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <p className="font-['DM_Sans:Medium',sans-serif] text-[14px] leading-[18px] text-slate-800 tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
                                    Initiative Structure
                                </p>
                                <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[16px] leading-[24px] text-[#5b5b5c] max-w-[577px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    Each initiative is broken down into specific sub-initiatives with clear goals and success metrics. Multiple departments contribute to each initiative through their specialized expertise.
                                </p>
                            </div>
                            <div>
                                <p className="font-['DM_Sans:Medium',sans-serif] text-[14px] leading-[18px] text-slate-800 tracking-[0.98px] uppercase mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>
                                    Department Contributions
                                </p>
                                <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[16px] leading-[24px] text-[#5b5b5c] max-w-[577px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                                    On each initiative page, you'll see how different teams across Clark Associates are working together to achieve our strategic objectives through coordinated efforts.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <PageNavigation
                previousPage={navInfo.previousPage}
                nextPage={navInfo.nextPage}
            />

            <Footer />
        </div>
    );
}
