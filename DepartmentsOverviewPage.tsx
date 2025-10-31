import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Breadcrumb } from './components/Breadcrumb';
import { PageNavigation } from './components/PageNavigation';
import { PageType } from './types/navigation';
import { getNavigationInfo } from './types/playbookNavigation';
import { Search } from 'lucide-react';
import svgPaths from './imports/svg-l8kehqissr';

interface DepartmentsOverviewPageProps {
    onNavigate: (page: PageType) => void;
}

interface Department {
    id: string;
    title: string;
    description: string;
    icon: string;
    iconColor: string;
    page: PageType;
}

interface DepartmentCategory {
    category: string;
    departments: Department[];
}

const departmentsData: DepartmentCategory[] = [
    {
        category: 'Operations',
        departments: [
            {
                id: 'supply-chain',
                title: 'Supply Chain & Distribution',
                description:
                    'Logistics, warehousing, and inventory management resources',
                icon: 'clipboard',
                iconColor: '#2b7fff',
                page: 'supply-chain-distribution',
            },
            {
                id: 'inbound',
                title: 'Inbound Logistics',
                description:
                    'Receiving processes, vendor coordination, and quality inspection',
                icon: 'truck-inbound',
                iconColor: '#00b8db',
                page: 'inbound-logistics',
            },
            {
                id: 'outbound',
                title: 'Outbound Logistics',
                description: 'Transportation, routing, and delivery protocols',
                icon: 'truck-outbound',
                iconColor: '#00a6f4',
                page: 'outbound-logistics',
            },
            {
                id: 'ops-support',
                title: 'Ops & Ops Support Services',
                description:
                    'Operational procedures and support team resources',
                icon: 'settings',
                iconColor: '#ff6900',
                page: 'ops-support-services',
            },
            {
                id: 'order-optimization',
                title: 'Order Optimization',
                description:
                    'Order processing workflows and optimization strategies',
                icon: 'trending-up',
                iconColor: '#00bc7d',
                page: 'order-optimization',
            },
        ],
    },
    {
        category: 'Product',
        departments: [
            {
                id: 'product-catalog',
                title: 'Product Catalog & Marketing',
                description:
                    'Merchandising guides, content standards, and marketing materials',
                icon: 'package',
                iconColor: '#ad46ff',
                page: 'product-catalog-marketing',
            },
        ],
    },
    {
        category: 'Technology',
        departments: [
            {
                id: 'it',
                title: 'Information Technology',
                description:
                    'Development standards, IT policies, and technical documentation',
                icon: 'cpu',
                iconColor: '#615fff',
                page: 'information-technology',
            },
            {
                id: 'development',
                title: 'Development',
                description:
                    'Engineering documentation, APIs, and technical specifications',
                icon: 'code',
                iconColor: '#8e51ff',
                page: 'development',
            },
        ],
    },
    {
        category: 'Corporate',
        departments: [
            {
                id: 'business-services',
                title: 'Business Services',
                description:
                    'Finance, legal, risk, and compliance documentation',
                icon: 'building',
                iconColor: '#00c950',
                page: 'business-services',
            },
            {
                id: 'charitable',
                title: 'Charitable Foundation',
                description:
                    'Community engagement programs and giving initiatives',
                icon: 'heart',
                iconColor: '#ff2056',
                page: 'charitable-foundation',
            },
        ],
    },
    {
        category: 'Creative',
        departments: [
            {
                id: 'design-media',
                title: 'Design & Media',
                description:
                    'Brand guidelines, design systems, and creative resources',
                icon: 'palette',
                iconColor: '#f6339a',
                page: 'design-media',
            },
            {
                id: 'content',
                title: 'Content',
                description:
                    'Content creation guidelines, style guides, and best practices',
                icon: 'pen-tool',
                iconColor: '#7ccf00',
                page: 'content',
            },
        ],
    },
    {
        category: 'Service',
        departments: [
            {
                id: 'warranty',
                title: 'Ready Kitchen Warranty',
                description:
                    'Warranty policies, claims processes, and support documentation',
                icon: 'shield',
                iconColor: '#fe9a00',
                page: 'ready-kitchen-warranty',
            },
            {
                id: 'customer-solutions',
                title: 'Customer Solutions',
                description: 'Customer service protocols and support resources',
                icon: 'headphones',
                iconColor: '#00bba7',
                page: 'customer-solutions',
            },
        ],
    },
    {
        category: 'Marketing',
        departments: [
            {
                id: 'sem',
                title: 'Search Engine Marketing',
                description:
                    'SEM strategies, campaign guidelines, and analytics',
                icon: 'search',
                iconColor: '#e12afb',
                page: 'search-engine-marketing',
            },
        ],
    },
];

// Icon components for each department
function DepartmentIcon({ icon, color }: { icon: string; color: string }) {
    const iconComponents: Record<string, JSX.Element> = {
        clipboard: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p2a7b8580}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.pfbaeef0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M6 13H18"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M6 17H18"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        'truck-inbound': (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p67fd620}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M15 18H9"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2beec100}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p13934880}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p1ff3c700}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        'truck-outbound': (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p67fd620}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M15 18H9"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2beec100}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p13934880}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p1ff3c700}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        settings: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p2a12b200}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        'trending-up': (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d="M16 7H22V13"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p13253c0}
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
                    d={svgPaths.p3bfee9c0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M12 22V12"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M3.29 7L12 12L20.71 7"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M7.5 4.27L16.5 9.42"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        cpu: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d="M12 20V22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M12 2V4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M17 20V22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M17 2V4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M2 12H4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M2 17H4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M2 7H4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M20 12H22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M20 17H22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M20 7H22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M7 20V22"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M7 2V4"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.pc216af0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p10ba7d80}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        code: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d="M16 18L22 12L16 6"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M8 6L2 12L8 18"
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
                    d={svgPaths.pd5bb600}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M8 6H16"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M16 14V18"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M16 10H16.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M12 10H12.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M8 10H8.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M12 14H12.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M8 14H8.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M12 18H12.01"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d="M8 18H8.01"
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
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        palette: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p91a73b0}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2476dfc0}
                    fill="white"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.pf6f2500}
                    fill="white"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p7aea480}
                    fill="white"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p2f047a30}
                    fill="white"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        'pen-tool': (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p887f620}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p17a13100}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p4ce5d00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        shield: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p3f3d8e00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        headphones: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d={svgPaths.p2edd0f00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
        search: (
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path
                    d="M21 21L16.66 16.66"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path
                    d={svgPaths.p19568f00}
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        ),
    };

    return (
        <div
            className="flex items-center justify-center rounded-[10px] size-[48px] shrink-0"
            style={{ backgroundColor: color }}
        >
            <div className="size-[24px]">
                {iconComponents[icon] || iconComponents.search}
            </div>
        </div>
    );
}

function DepartmentCard({
    department,
    onNavigate,
}: {
    department: Department;
    onNavigate: (page: PageType) => void;
}) {
    return (
        <div
            onClick={() => onNavigate(department.page)}
            className="bg-white h-[244px] rounded-[14px] border-2 border-[rgba(0,0,0,0.1)] p-[2px] hover:border-[rgba(0,113,97,0.3)] transition-colors cursor-pointer group"
        >
            <div className="relative h-full">
                {/* Icon */}
                <div className="absolute left-[24px] top-[24px]">
                    <DepartmentIcon
                        icon={department.icon}
                        color={department.iconColor}
                    />
                </div>

                {/* Title */}
                <div className="absolute left-[24px] top-[94px] right-[24px]">
                    <h3
                        className="font-['DM_Sans:Bold',sans-serif] leading-[24px] text-[24px] text-slate-800"
                        style={{ fontVariationSettings: "'opsz' 14" }}
                    >
                        {department.title}
                    </h3>
                </div>

                {/* Description */}
                <div className="absolute left-[24px] top-[124px] right-[24px]">
                    <p
                        className="font-['DM_Sans:9pt_Regular',sans-serif] leading-[24px] text-[16px] text-[#5b5b5c]"
                        style={{ fontVariationSettings: "'opsz' 9" }}
                    >
                        {department.description}
                    </p>
                </div>

                {/* Link */}
                <div className="absolute left-[26px] bottom-[22px] flex gap-[8px] items-center">
                    <span
                        className="font-['DM_Sans:9pt_Regular',sans-serif] leading-[20px] text-[14px] text-[#2e5794] group-hover:underline"
                        style={{ fontVariationSettings: "'opsz' 9" }}
                    >
                        View Forecast
                    </span>
                    <div className="size-[16px]">
                        <svg
                            className="block size-full"
                            fill="none"
                            viewBox="0 0 12 12"
                        >
                            <path
                                clipRule="evenodd"
                                d={svgPaths.p9892c80}
                                fill="#5B5B5C"
                                fillRule="evenodd"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function DepartmentsOverviewPage({
    onNavigate,
}: DepartmentsOverviewPageProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const navInfo = getNavigationInfo('departments-forecasts-overview');

    // Filter departments based on search query
    const filteredData = departmentsData
        .map((category) => ({
            ...category,
            departments: category.departments.filter(
                (dept) =>
                    dept.title
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    dept.description
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
            ),
        }))
        .filter((category) => category.departments.length > 0);

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header
                onNavigate={onNavigate}
                currentPage="departments-forecasts-overview"
            />
            <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />

            <main className="flex-1 pt-[45px]">
                <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 mt-[73px] mr-[382px] mb-[0px] ml-[382px]">
                    {/* Hero Section */}
                    <div className="mb-12">
                        {/* Badge */}
                        <div className="mb-10">
                            <div className="inline-flex bg-[#007161] rounded-[8px] px-[9px] py-[3px]">
                                <p
                                    className="font-['DM_Sans:Medium',sans-serif] text-[12px] leading-[16px] text-white"
                                    style={{
                                        fontVariationSettings: "'opsz' 14",
                                    }}
                                >
                                    Knowledge Base
                                </p>
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="font-['DM_Serif_Display:Regular',sans-serif] text-[48px] leading-[48px] text-slate-800 mb-6">
                            Department Forecasts
                        </h1>

                        {/* Description */}
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] text-[20px] leading-[28px] text-[#5b5b5c] max-w-[768px] mb-8"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Centralized knowledge repositories for each
                            department, providing easy access to documentation,
                            best practices, and team-specific resources.
                        </p>

                        {/* Search */}
                        <div className="relative max-w-[448px]">
                            <div className="absolute left-[12px] top-[10px] size-[16px] pointer-events-none">
                                <Search
                                    className="size-full text-[#5b5b5c]"
                                    strokeWidth={1.33}
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Search departments..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-[36px] bg-slate-50 rounded-[8px] pl-[40px] pr-[12px] py-[4px] font-['DM_Sans:9pt_Regular',sans-serif] text-[14px] text-[#5b5b5c] placeholder:text-[#5b5b5c] focus:outline-none focus:ring-2 focus:ring-[#007161]/20"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            />
                        </div>
                    </div>

                    {/* Department Categories */}
                    <div className="flex flex-col gap-[48px]">
                        {filteredData.map((category) => (
                            <div key={category.category}>
                                {/* Category Heading */}
                                <h2 className="font-['DM_Serif_Display:Regular',sans-serif] text-[32px] leading-[32px] text-slate-800 mb-6">
                                    {category.category}
                                </h2>

                                {/* Department Cards Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {category.departments.map((department) => (
                                        <DepartmentCard
                                            key={department.id}
                                            department={department}
                                            onNavigate={onNavigate}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}

                        {filteredData.length === 0 && (
                            <div className="text-center py-12">
                                <p
                                    className="font-['DM_Sans:9pt_Regular',sans-serif] text-[18px] text-[#5b5b5c]"
                                    style={{
                                        fontVariationSettings: "'opsz' 9",
                                    }}
                                >
                                    No departments found matching "{searchQuery}
                                    "
                                </p>
                            </div>
                        )}
                    </div>

                    {/* CTA Section */}
                    <div className="mt-12">
                        <div className="bg-white rounded-[10px] border-2 border-[rgba(0,113,97,0.2)] p-8 md:p-12 text-center">
                            <h3 className="font-['DM_Serif_Display:Regular',sans-serif] text-[32px] leading-[32px] text-slate-800 mb-4">
                                Need to Add or Update Documentation?
                            </h3>
                            <p
                                className="font-['DM_Sans:9pt_Regular',sans-serif] text-[16px] leading-[24px] text-[#5b5b5c] max-w-[659px] mx-auto"
                                style={{ fontVariationSettings: "'opsz' 9" }}
                            >
                                Each department's knowledge base is maintained
                                by its respective team. If you need to add new
                                documentation or update existing content, please
                                reach out to the team lead or submit a
                                documentation request.
                            </p>
                        </div>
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
