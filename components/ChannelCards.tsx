import { ChevronRight } from 'lucide-react';
import svgPaths from '../imports/svg-qrds0ro989';
// Figma asset imports removed - not compatible with webpack
// import img from "figma:asset/6cd48e743fd096ce58ef646c4610bd1486c1c800.png";
// import img1 from "figma:asset/15e4ae66a651028eea238eb9ddfb91ddc64db631.png";
import { PageType } from '../types/navigation';

interface ChannelCardsProps {
    onNavigate?: (page: PageType) => void;
}

export function ChannelCards({ onNavigate }: ChannelCardsProps) {
    return (
        <section className="bg-white py-20">
            <div className="max-w-[1280px] mx-auto px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[48px] leading-[48px] text-slate-800 mb-4">
                        Our Four Channels
                    </h2>
                    <p
                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[18px] leading-[28px] text-[#5b5b5c] max-w-[672px] mx-auto"
                        style={{ fontVariationSettings: "'opsz' 9" }}
                    >
                        Each channel is uniquely positioned to serve specific
                        market segments with tailored solutions and exceptional
                        service.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 gap-6">
                    {/* WebstaurantStore Card */}
                    <div
                        onClick={() => onNavigate?.('webstaurant-store')}
                        className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-[49.25px] h-[49.25px] flex items-center justify-center">
                                <svg
                                    width="50"
                                    height="50"
                                    viewBox="0 0 50 50"
                                    fill="none"
                                >
                                    <path
                                        d={svgPaths.pf57d500}
                                        fill="#4C9C2E"
                                    />
                                    <path
                                        d={svgPaths.p38bc6800}
                                        fill="#4C9C2E"
                                    />
                                    <path
                                        d={svgPaths.p14e64700}
                                        fill="#4C9C2E"
                                    />
                                    <path
                                        d={svgPaths.p1eb50900}
                                        fill="#4C9C2E"
                                    />
                                    <path d={svgPaths.p21b46600} fill="white" />
                                </svg>
                            </div>
                            <div className="bg-[#2b4c55] rounded-lg px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    Digital Commerce
                                </p>
                            </div>
                        </div>

                        <h3 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800 mb-2">
                            WebstaurantStore
                        </h3>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#5b5b5c] mb-4"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            E-Commerce at Scale
                        </p>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[26px] text-[#5b5b5c] mb-6"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Leading e-commerce platform for restaurant supplies
                            and equipment with extensive catalog and nationwide
                            reach.
                        </p>

                        <div className="border-t border-[rgba(0,0,0,0.1)] pt-3 pb-1 mb-3 space-y-3">
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p32887f80}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p35b3faa0}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p188b8380}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3694d280}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Customer Base:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        All segments, nationwide reach
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p3155f180}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.pea6a680}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Key Strengths:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Extensive catalog, competitive pricing,
                                        fast shipping
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 text-[#007161]">
                            <span
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                Learn More
                            </span>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>

                    {/* The Restaurant Store Card */}
                    <div
                        onClick={() => onNavigate?.('the-restaurant-store')}
                        className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-[49.25px] h-[49.25px] rounded-[3.7px] relative overflow-hidden">
                                {/* Figma asset images removed - not compatible with webpack */}
                                <div className="absolute inset-0 bg-[#359668] rounded-[3.7px]" />
                                <svg
                                    className="absolute inset-[14.19%_9.37%_15.35%_8.95%]"
                                    fill="none"
                                    viewBox="0 0 41 35"
                                >
                                    <path d={svgPaths.p220c5480} fill="white" />
                                    <path d={svgPaths.p3226a680} fill="white" />
                                    <path d={svgPaths.p1c5a2480} fill="white" />
                                    <path d={svgPaths.p32b69700} fill="white" />
                                </svg>
                            </div>
                            <div className="bg-[#2b4c55] rounded-lg px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    Retail & Small Business
                                </p>
                            </div>
                        </div>

                        <h3 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800 mb-2">
                            The Restaurant Store
                        </h3>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#5b5b5c] mb-4"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Retail Convenience
                        </p>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[26px] text-[#5b5b5c] mb-6"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Direct-to-operator retail channel serving restaurant
                            professionals with immediate product availability
                            and hands-on support.
                        </p>

                        <div className="border-t border-[rgba(0,0,0,0.1)] pt-3 pb-1 mb-3 space-y-3">
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p32887f80}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p35b3faa0}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p188b8380}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3694d280}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Customer Base:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Independent restaurants, small chains
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p3155f180}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.pea6a680}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Key Strengths:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Immediate availability, retail
                                        convenience, hands-on support
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 text-[#007161]">
                            <span
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                Learn More
                            </span>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>

                    {/* CFSE/11400 Card */}
                    <div
                        onClick={() => onNavigate?.('cfse-11400')}
                        className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <div className="bg-[#1d7e5d] rounded-[8.15px] w-[49.25px] h-[49.25px] flex items-center justify-center p-[8.41px]">
                                    <svg
                                        width="36"
                                        height="21"
                                        viewBox="0 0 36 21"
                                        fill="none"
                                    >
                                        <path
                                            d={svgPaths.pf4cc2f0}
                                            fill="white"
                                        />
                                    </svg>
                                </div>
                                <div className="bg-[#f89728] rounded-[8.15px] w-[49.25px] h-[49.25px] flex items-center justify-center p-[8.41px]">
                                    <svg
                                        viewBox="0 0 41 11"
                                        fill="none"
                                        className="w-full h-auto"
                                    >
                                        <path
                                            d={svgPaths.p13cbe00}
                                            fill="white"
                                        />
                                        <path
                                            d={svgPaths.p1473ee80}
                                            fill="white"
                                        />
                                        <path
                                            d={svgPaths.p25265900}
                                            fill="white"
                                        />
                                        <path
                                            d={svgPaths.p2b522000}
                                            fill="white"
                                        />
                                        <path
                                            d={svgPaths.p13185ec0}
                                            fill="white"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="bg-[#2b4c55] rounded-lg px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    Commercial Foodservice
                                </p>
                            </div>
                        </div>

                        <h3 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800 mb-2">
                            CFSE + 11400
                        </h3>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#5b5b5c] mb-4"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Local Expertise Nationwide
                        </p>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[26px] text-[#5b5b5c] mb-6"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Specialized foodservice equipment and supply
                            solutions with deep market knowledge and service
                            excellence.
                        </p>

                        <div className="border-t border-[rgba(0,0,0,0.1)] pt-3 pb-1 mb-3 space-y-3">
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p32887f80}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3b6ee540}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p188b8380}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3694d280}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Customer Base:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Regional restaurants, institutional
                                        operators
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p3155f180}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.pea6a680}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Key Strengths:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Product expertise, local market
                                        knowledge, service excellence
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 text-[#007161]">
                            <span
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                Learn More
                            </span>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>

                    {/* Clark National Accounts Card */}
                    <div
                        onClick={() => onNavigate?.('clark-national-accounts')}
                        className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-[49.25px] h-[49.25px] flex items-center justify-center">
                                <svg
                                    width="50"
                                    height="50"
                                    viewBox="0 0 50 50"
                                    fill="none"
                                >
                                    <path
                                        d={svgPaths.p31bd3b80}
                                        fill="#0EAB93"
                                    />
                                    <path d={svgPaths.p10f89780} fill="white" />
                                </svg>
                            </div>
                            <div className="bg-[#2b4c55] rounded-lg px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] font-medium text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    B2B Enterprise Solutions
                                </p>
                            </div>
                        </div>

                        <h3 className="font-['DM_Serif_Display:Regular',sans-serif] not-italic text-[32px] leading-[32px] text-slate-800 mb-2">
                            Clark National Accounts
                        </h3>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#5b5b5c] mb-4"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Partnerships at Scale
                        </p>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[26px] text-[#5b5b5c] mb-6"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Enterprise-level partnerships serving large-scale
                            commercial operations with strategic account
                            management and volume solutions.
                        </p>

                        <div className="border-t border-[rgba(0,0,0,0.1)] pt-3 pb-1 mb-3 space-y-3">
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p32887f80}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3b6ee540}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p188b8380}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.p3694d280}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Customer Base:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        National chains, multi-unit operators
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d={svgPaths.p3155f180}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                    <path
                                        d={svgPaths.pea6a680}
                                        stroke="#5B5B5C"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.33333"
                                    />
                                </svg>
                                <div>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Key Strengths:{' '}
                                    </span>
                                    <span
                                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                        style={{
                                            fontVariationSettings: "'opsz' 9",
                                        }}
                                    >
                                        Strategic partnerships, volume pricing,
                                        dedicated account management
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 text-[#007161]">
                            <span
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                Learn More
                            </span>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
