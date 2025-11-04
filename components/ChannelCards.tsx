import { ChevronRight } from 'lucide-react';
import svgPaths from '../imports/svg-qrds0ro989';
import { PageType } from '../types/navigation';

interface ChannelCardsProps {
    onNavigate?: (page: PageType) => void;
}

interface ChannelDetail {
    label: string;
    value: string;
    icon: 'users' | 'star';
}

interface ChannelData {
    id: PageType;
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    logo: React.ReactNode;
    details: ChannelDetail[];
}

const channelsData: ChannelData[] = [
    {
        id: 'webstaurant-store',
        title: 'WebstaurantStore',
        subtitle: 'E-Commerce at Scale',
        description: 'Leading e-commerce platform for restaurant supplies and equipment with extensive catalog and nationwide reach.',
        badge: 'Digital Commerce',
        logo: (
            <div className="w-[49.25px] h-[49.25px] flex items-center justify-center">
                <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                    <path d={svgPaths.pf57d500} fill="#4C9C2E" />
                    <path d={svgPaths.p38bc6800} fill="#4C9C2E" />
                    <path d={svgPaths.p14e64700} fill="#4C9C2E" />
                    <path d={svgPaths.p1eb50900} fill="#4C9C2E" />
                    <path d={svgPaths.p21b46600} fill="white" />
                </svg>
            </div>
        ),
        details: [
            { label: 'Customer Base:', value: 'All segments, nationwide reach', icon: 'users' },
            { label: 'Key Strengths:', value: 'Extensive catalog, competitive pricing, fast shipping', icon: 'star' }
        ]
    },
    {
        id: 'the-restaurant-store',
        title: 'The Restaurant Store',
        subtitle: 'Retail Convenience',
        description: 'Direct-to-operator retail channel serving restaurant professionals with immediate product availability and hands-on support.',
        badge: 'Retail & Small Business',
        logo: (
            <div className="w-[49.25px] h-[49.25px] rounded-[3.7px] relative overflow-hidden">
                <div className="absolute inset-0 bg-[#359668] rounded-[3.7px]" />
                <svg className="absolute inset-[14.19%_9.37%_15.35%_8.95%]" fill="none" viewBox="0 0 41 35">
                    <path d={svgPaths.p220c5480} fill="white" />
                    <path d={svgPaths.p3226a680} fill="white" />
                    <path d={svgPaths.p1c5a2480} fill="white" />
                    <path d={svgPaths.p32b69700} fill="white" />
                </svg>
            </div>
        ),
        details: [
            { label: 'Customer Base:', value: 'Independent restaurants, small chains', icon: 'users' },
            { label: 'Key Strengths:', value: 'Immediate availability, retail convenience, hands-on support', icon: 'star' }
        ]
    },
    {
        id: 'cfse-11400',
        title: 'CFSE + 11400',
        subtitle: 'Local Expertise Nationwide',
        description: 'Specialized foodservice equipment and supply solutions with deep market knowledge and service excellence.',
        badge: 'Commercial Foodservice',
        logo: (
            <div className="flex items-center gap-2">
                <div className="bg-[#1d7e5d] rounded-[8.15px] w-[49.25px] h-[49.25px] flex items-center justify-center p-[8.41px]">
                    <svg width="36" height="21" viewBox="0 0 36 21" fill="none">
                        <path d={svgPaths.pf4cc2f0} fill="white" />
                    </svg>
                </div>
                <div className="bg-[#f89728] rounded-[8.15px] w-[49.25px] h-[49.25px] flex items-center justify-center p-[8.41px]">
                    <svg viewBox="0 0 41 11" fill="none" className="w-full h-auto">
                        <path d={svgPaths.p13cbe00} fill="white" />
                        <path d={svgPaths.p1473ee80} fill="white" />
                        <path d={svgPaths.p25265900} fill="white" />
                        <path d={svgPaths.p2b522000} fill="white" />
                        <path d={svgPaths.p13185ec0} fill="white" />
                    </svg>
                </div>
            </div>
        ),
        details: [
            { label: 'Customer Base:', value: 'Regional restaurants, institutional operators', icon: 'users' },
            { label: 'Key Strengths:', value: 'Product expertise, local market knowledge, service excellence', icon: 'star' }
        ]
    },
    {
        id: 'clark-national-accounts',
        title: 'Clark National Accounts',
        subtitle: 'Partnerships at Scale',
        description: 'Enterprise-level partnerships serving large-scale commercial operations with strategic account management and volume solutions.',
        badge: 'B2B Enterprise Solutions',
        logo: (
            <div className="w-[49.25px] h-[49.25px] flex items-center justify-center">
                <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                    <path d={svgPaths.p31bd3b80} fill="#0EAB93" />
                    <path d={svgPaths.p10f89780} fill="white" />
                </svg>
            </div>
        ),
        details: [
            { label: 'Customer Base:', value: 'National chains, multi-unit operators', icon: 'users' },
            { label: 'Key Strengths:', value: 'Strategic partnerships, volume pricing, dedicated account management', icon: 'star' }
        ]
    }
];

const getIconPaths = (icon: 'users' | 'star') => {
    if (icon === 'users') {
        return [
            { d: svgPaths.p32887f80 },
            { d: svgPaths.p35b3faa0 },
            { d: svgPaths.p188b8380 },
            { d: svgPaths.p3694d280 }
        ];
    }
    return [
        { d: svgPaths.p3155f180 },
        { d: svgPaths.pea6a680 }
    ];
};

export function ChannelCards({ onNavigate }: ChannelCardsProps) {
    return (
        <section className="bg-white py-12 xs:py-16 sm:py-20 overflow-hidden w-full">
            <div className="max-w-[1280px] mx-auto px-4 xs:px-6 sm:px-8 w-full">
                {/* Section Header */}
                <div className="text-center mb-8 xs:mb-10 sm:mb-12">
                    <h2 className="font-['DM_Serif_Display:Regular'] not-italic text-[32px] xs:text-[36px] sm:text-[42px] md:text-[48px] leading-tight text-slate-800 mb-3 xs:mb-4">
                        Our Four Channels
                    </h2>
                    <p
                        className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px] leading-[24px] xs:leading-[26px] sm:leading-[28px] text-[#5b5b5c] max-w-[672px] mx-auto px-4"
                        style={{ fontVariationSettings: "'opsz' 9" }}
                    >
                        Each channel is uniquely positioned to serve specific
                        market segments with tailored solutions and exceptional
                        service.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-5 sm:gap-6">
                    {channelsData.map((channel) => (
                        <div
                            key={channel.id}
                            onClick={() => onNavigate?.(channel.id)}
                            className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[12px] xs:rounded-[14px] p-4 xs:p-5 sm:p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            {/* Header with Logo and Badge */}
                            <div className="flex items-start justify-between mb-4 xs:mb-5 sm:mb-6">
                                {channel.logo}
                                <div className="bg-[#2b4c55] rounded-lg px-[8px] xs:px-[9px] py-[2px] xs:py-[3px]">
                                    <p
                                        className="font-['DM_Sans:Medium',sans-serif] font-medium text-[11px] xs:text-[12px] leading-[14px] xs:leading-[16px] text-white"
                                        style={{ fontVariationSettings: "'opsz' 14" }}
                                    >
                                        {channel.badge}
                                    </p>
                                </div>
                            </div>

                            {/* Title and Description */}
                            <h3 className="font-['DM_Serif_Display:Regular'] not-italic text-[24px] xs:text-[28px] sm:text-[32px] leading-tight text-slate-800 mb-1.5 xs:mb-2">
                                {channel.title}
                            </h3>
                            <p
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] xs:text-[15px] sm:text-[16px] leading-[22px] xs:leading-[23px] sm:leading-[24px] text-[#5b5b5c] mb-3 xs:mb-4"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                {channel.subtitle}
                            </p>
                            <p
                                className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] xs:text-[15px] sm:text-[16px] leading-[24px] xs:leading-[25px] sm:leading-[26px] text-[#5b5b5c] mb-4 xs:mb-5 sm:mb-6"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                {channel.description}
                            </p>

                            {/* Details */}
                            <div className="border-t border-[rgba(0,0,0,0.1)] pt-3 pb-1 mb-3 space-y-3">
                                {channel.details.map((detail, idx) => {
                                    const iconPaths = getIconPaths(detail.icon);
                                    return (
                                        <div key={idx} className="flex items-start gap-4">
                                            <svg
                                                className="w-4 h-4 mt-0.5 shrink-0"
                                                fill="none"
                                                viewBox="0 0 16 16"
                                            >
                                                {iconPaths.map((path, pathIdx) => (
                                                    <path
                                                        key={pathIdx}
                                                        d={path.d}
                                                        stroke="#5B5B5C"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="1.33333"
                                                    />
                                                ))}
                                            </svg>
                                            <div>
                                                <span
                                                    className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]"
                                                    style={{ fontVariationSettings: "'opsz' 9" }}
                                                >
                                                    {detail.label}{' '}
                                                </span>
                                                <span
                                                    className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] text-slate-800"
                                                    style={{ fontVariationSettings: "'opsz' 9" }}
                                                >
                                                    {detail.value}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Learn More Link */}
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
                    ))}
                </div>
            </div>
        </section>
    );
}
