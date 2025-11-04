import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Breadcrumb } from './components/Breadcrumb';
import { PageNavigation } from './components/PageNavigation';
import { PageType } from './types/navigation';
import { getNavigationInfo } from './types/playbookNavigation';
import { ChevronDown, Download } from 'lucide-react';
import svgPaths from './imports/svg-7lwbdp105z';

interface ArchivesPageProps {
    onNavigate: (page: PageType) => void;
}

interface ArchiveCard {
    id: string;
    title: string;
    description: string;
    icon: string;
    iconColor: string;
    pdfUrl?: string;
}

interface ArchiveCategory {
    category: string;
    cards: ArchiveCard[];
}

interface YearArchive {
    year: string;
    description: string;
    categories: ArchiveCategory[];
}

const sharedCategories: ArchiveCategory[] = [
    {
        category: 'Distribution Channels',
        cards: [
            {
                id: 'webstaurant',
                title: 'WebstaurantStore',
                description: 'Storefront Annual Updates',
                icon: 'cart',
                iconColor: '#00a9a5',
            },
            {
                id: 'restaurant-store',
                title: 'The Restaurant Store',
                description: 'Retail Channel Annual Updates',
                icon: 'store',
                iconColor: '#00665e',
            },
            {
                id: 'cfse',
                title: 'CFSE & 11400',
                description: 'Food Service Equipment Strategy',
                icon: 'building',
                iconColor: '#4a5568',
            },
            {
                id: 'national',
                title: 'National Accounts',
                description: 'Enterprise B2B Annual Updates',
                icon: 'folder',
                iconColor: '#1e3a8a',
            },
        ],
    },
    {
        category: 'Core Services',
        cards: [
            {
                id: 'business',
                title: 'Business Services',
                description: 'Finance, legal, compliance',
                icon: 'briefcase',
                iconColor: '#007161',
            },
            {
                id: 'employee',
                title: 'Employee Services',
                description: 'HR, benefits, people ops',
                icon: 'users',
                iconColor: '#7c3aed',
            },
            {
                id: 'procurement',
                title: 'Procurement',
                description: 'Sourcing, vendor management',
                icon: 'package',
                iconColor: '#007161',
            },
            {
                id: 'tech',
                title: 'Technology & Marketing',
                description: 'IT infrastructure, marketing',
                icon: 'monitor',
                iconColor: '#1e3a8a',
            },
            {
                id: 'community',
                title: 'Community Outreach',
                description: 'Foundation, community programs',
                icon: 'heart',
                iconColor: '#007161',
            },
        ],
    },
];

const archivesData: YearArchive[] = [
    {
        year: '2025',
        description: 'Distribution channels and core services',
        categories: sharedCategories,
    },
    {
        year: '2024',
        description: 'Distribution channels and core services',
        categories: sharedCategories,
    },
    {
        year: '2023',
        description: 'Distribution channels and core services',
        categories: sharedCategories,
    },
    {
        year: '2022',
        description: 'Distribution channels and core services',
        categories: sharedCategories,
    },
];

function ArchiveIcon({ icon, color }: { icon: string; color: string }) {
    const iconComponents: Record<string, JSX.Element> = {
        cart: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p33c1b680}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.pd438b00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2fb16300}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        store: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p8095140}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p34a027c0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p17181500}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M2 7H22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p1827a4c0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        building: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.pfb16970}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p13754d00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p281e4940}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 6H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 10H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 14H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 18H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        folder: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.pfb16970}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p13754d00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p281e4940}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 6H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 10H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 14H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M10 18H14"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        briefcase: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p22caafc0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p33d8b700}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        users: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p1d820380}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p27451300}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2981fe00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p161d4800}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        package: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d="M12 2V22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2ba0dca0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        monitor: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p3b60e6c0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M20.054 15.987H3.946"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        heart: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p3f86cd40}
                    stroke="#007161"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
    };

    const isOutline = icon === 'heart';

    return (
        <div
            className={`flex items-center justify-center rounded-[10px] size-[48px] shrink-0 ${
                isOutline ? 'bg-white border-2' : ''
            }`}
            style={
                isOutline ? { borderColor: color } : { backgroundColor: color }
            }
        >
            <div className="size-[24px]">
                {iconComponents[icon] || iconComponents.briefcase}
            </div>
        </div>
    );
}

function ArchiveCardComponent({ card }: { card: ArchiveCard }) {
    return (
        <div className="bg-white rounded-[14px] border-2 border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,113,97,0.3)] transition-colors min-h-[220px] sm:min-h-[236px] flex flex-col p-5 sm:p-6">
            {/* Icon */}
            <div className="mb-4 sm:mb-[18px]">
                <ArchiveIcon icon={card.icon} color={card.iconColor} />
            </div>

            {/* Title */}
            <h3
                className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[18px] sm:leading-[20px] text-[14px] sm:text-[16px] text-slate-800 mb-1 sm:mb-[6px]"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                {card.title}
            </h3>

            {/* Description */}
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] leading-[20px] sm:leading-[24px] text-[14px] sm:text-[16px] text-[#5b5b5c] mb-auto"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                {card.description}
            </p>

            {/* Download Button */}
            <button className="h-[32px] flex items-center gap-2 px-3 bg-white rounded-[8px] border border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,113,97,0.3)] transition-colors mt-3 sm:mt-4 self-start">
                <Download
                    className="size-4 text-slate-800"
                    strokeWidth={1.33}
                />
                <span
                    className="font-['DM_Sans:Medium',sans-serif] leading-[20px] text-[13px] sm:text-[14px] text-slate-800"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Download PDF
                </span>
            </button>
        </div>
    );
}

function YearSection({
    yearData,
    isExpanded,
    onToggle,
}: {
    yearData: YearArchive;
    isExpanded: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="bg-white rounded-[10px] border-2 border-[rgba(0,0,0,0.1)]">
            {/* Header Button */}
            <button
                onClick={onToggle}
                className="w-full px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between hover:bg-slate-50 transition-colors rounded-[10px]"
            >
                <div className="flex flex-col items-start gap-1 sm:gap-[4px]">
                    <h2 className="font-['DM_Serif_Display:Regular'] text-[24px] sm:text-[28px] lg:text-[32px] leading-[28px] sm:leading-[32px] text-slate-800">
                        {yearData.year} Annual Updates
                    </h2>
                    <p
                        className="font-['DM_Sans:9pt_Regular',sans-serif]  text-[14px] sm:text-[16px] leading-[20px] sm:leading-[24px] text-[#5b5b5c]"
                        style={{ fontVariationSettings: "'opsz' 9" }}
                    >
                        {yearData.description}
                    </p>
                </div>
                <ChevronDown
                    className={`size-5 sm:size-6 text-[#5b5b5c] transition-transform shrink-0 ${
                        isExpanded ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                />
            </button>

            {/* Expandable Content */}
            {isExpanded && yearData.categories.length > 0 && (
                <div className="border-t border-[rgba(0,0,0,0.1)] px-3 sm:px-6 py-6">
                    <div className="flex flex-col gap-6 sm:gap-8">
                        {yearData.categories.map((category, idx) => (
                            <div key={category.category}>
                                {/* Category Title */}
                                <h3
                                    className="font-['DM_Sans:Bold',sans-serif] text-[16px] sm:text-[18px] lg:text-[20px] leading-[20px] sm:leading-[24px] text-[#5b5b5c] mb-4"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    {category.category}
                                </h3>

                                {/* Cards Grid */}
                                <div className={`grid grid-cols-1 ${idx === 0 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-4`}>
                                    {category.cards.map((card) => (
                                        <ArchiveCardComponent
                                            key={card.id}
                                            card={card}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ArchivesPage({ onNavigate }: ArchivesPageProps) {
    const [expandedYear, setExpandedYear] = useState<string>('2025');
    const navInfo = getNavigationInfo('archives');

    const toggleYear = (year: string) => {
        setExpandedYear(expandedYear === year ? '' : year);
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header onNavigate={onNavigate} currentPage="archives" />
            <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />

            <main className="flex-1 pt-[110px]">
                <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-12 sm:py-16">
                    {/* Hero Section */}
                    <div className="mb-12 sm:mb-16">
                        {/* Badge */}
                        <div className="mb-4 sm:mb-6">
                            <div className="inline-flex bg-[#007161] rounded-[8px] px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    Annual Updates
                                </p>
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="font-['DM_Serif_Display:Regular'] text-[32px] sm:text-[40px] lg:text-[48px] leading-[36px] sm:leading-[44px] lg:leading-[48px] text-slate-800 mb-4 sm:mb-6">
                            Archives
                        </h1>

                        {/* Description */}
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[16px] sm:text-[18px] lg:text-[20px] leading-[26px] sm:leading-[30px] lg:leading-[32px] text-[#5b5b5c] max-w-[726px]"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            View previous Annual Updates from our distribution
                            channels and core services teams.
                        </p>
                    </div>

                    {/* Year Sections */}
                    <div className="flex flex-col gap-6 sm:gap-8 mb-12 sm:mb-16">
                        {archivesData.map((yearData) => (
                            <YearSection
                                key={yearData.year}
                                yearData={yearData}
                                isExpanded={expandedYear === yearData.year}
                                onToggle={() => toggleYear(yearData.year)}
                            />
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="bg-white rounded-[10px] border-2 border-[rgba(0,113,97,0.2)] p-6 sm:p-10 lg:p-12 text-center">
                        <h3 className="font-['DM_Serif_Display:Regular'] font-normal text-[24px] sm:text-[28px] lg:text-[32px] leading-[28px] sm:leading-[32px] text-slate-800 mb-3 sm:mb-4">
                            Looking for Older Archives?
                        </h3>
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] text-[#5b5b5c] max-w-[768px] mx-auto"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            If you need access to annual updates from before
                            2023, please contact the Strategy & Operations team
                            at{' '}
                            <a
                                href="mailto:strategy@clarkassociates.com"
                                className="text-[#007161] hover:underline"
                            >
                                strategy@clarkassociates.com
                            </a>
                        </p>
                    </div>
                </div>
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
