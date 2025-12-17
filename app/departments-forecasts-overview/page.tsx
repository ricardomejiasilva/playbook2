'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageNavigation } from '@/components/PageNavigation';
import { PageType } from '@/types/navigation';
import { getNavigationInfo } from '@/types/playbookNavigation';
import { Search } from '@/components/Icons';
import svgPaths from '@/imports/svg-l8kehqissr';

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
                page: 'supply-chain-distribution' as PageType,
            },
            {
                id: 'inbound',
                title: 'Inbound Logistics',
                description:
                    'Receiving processes, vendor coordination, and quality inspection',
                icon: 'truck-inbound',
                iconColor: '#00b8db',
                page: 'inbound-logistics' as PageType,
            },
            {
                id: 'outbound',
                title: 'Outbound Logistics',
                description: 'Transportation, routing, and delivery protocols',
                icon: 'truck-outbound',
                iconColor: '#00a6f4',
                page: 'outbound-logistics' as PageType,
            },
            {
                id: 'ops-support',
                title: 'Ops & Ops Support Services',
                description:
                    'Operational procedures and support team resources',
                icon: 'settings',
                iconColor: '#ff6900',
                page: 'ops-support-services' as PageType,
            },
            {
                id: 'order-optimization',
                title: 'Order Optimization',
                description:
                    'Order processing workflows and optimization strategies',
                icon: 'trending-up',
                iconColor: '#00bc7d',
                page: 'order-optimization' as PageType,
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
                page: 'product-catalog-marketing' as PageType,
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
                page: 'information-technology' as PageType,
            },
            {
                id: 'development',
                title: 'Development',
                description:
                    'Engineering documentation, APIs, and technical specifications',
                icon: 'code',
                iconColor: '#8e51ff',
                page: 'development' as PageType,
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
                page: 'business-services' as PageType,
            },
            {
                id: 'charitable',
                title: 'Charitable Foundation',
                description:
                    'Community engagement programs and giving initiatives',
                icon: 'heart',
                iconColor: '#ff2056',
                page: 'charitable-foundation' as PageType,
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
                page: 'design-media' as PageType,
            },
            {
                id: 'content',
                title: 'Content',
                description:
                    'Content creation guidelines, style guides, and best practices',
                icon: 'pen-tool',
                iconColor: '#7ccf00',
                page: 'content' as PageType,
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
                page: 'ready-kitchen-warranty' as PageType,
            },
            {
                id: 'customer-solutions',
                title: 'Customer Solutions',
                description: 'Customer service protocols and support resources',
                icon: 'headphones',
                iconColor: '#00bba7',
                page: 'customer-solutions' as PageType,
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
                page: 'search-engine-marketing' as PageType,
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
}: {
    department: Department;
}) {
    return (
        <Link
            href={`/${department.page}`}
            className="bg-white w-full min-h-[220px] sm:min-h-[244px] rounded-[14px] border-2 border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,113,97,0.3)] transition-colors cursor-pointer group flex flex-col p-5 sm:p-6"
        >
            {/* Icon */}
            <div className="mb-6 sm:mb-[46px]">
                <DepartmentIcon
                    icon={department.icon}
                    color={department.iconColor}
                />
            </div>

            {/* Title */}
            <h3
                className="font-['DM_Sans:Bold',sans-serif] leading-[22px] sm:leading-[24px] text-[18px] sm:text-[20px] lg:text-[24px] text-slate-800 mb-2 sm:mb-[6px]"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                {department.title}
            </h3>

            {/* Description */}
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin leading-[20px] sm:leading-[24px] text-[14px] sm:text-[16px] text-[#5b5b5c] mb-auto"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                {department.description}
            </p>

            {/* Link */}
            <div className="flex gap-[8px] items-center mt-4">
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
        </Link>
    );
}

export default function DepartmentsOverviewPage() {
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
                currentPage="departments-forecasts-overview"
            />
            <Breadcrumb items={navInfo.breadcrumb} />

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
                                    Department Forecasts
                                </p>
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="font-['DM_Serif_Display:Regular'] text-[32px] sm:text-[40px] lg:text-[48px] leading-[36px] sm:leading-[44px] lg:leading-[48px] text-slate-800 mb-4 sm:mb-6">
                            Department Overview
                        </h1>

                        {/* Description */}
                        <p
                            className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[16px] sm:text-[18px] lg:text-[20px] leading-[26px] sm:leading-[30px] lg:leading-[32px] text-[#5b5b5c] max-w-[726px]"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Explore detailed forecasts and strategic initiatives
                            for each department across the organization.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative max-w-[480px] mb-12 sm:mb-16">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search
                                className="size-5 text-[#9ca3af]"
                                strokeWidth={2}
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Search departments..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-11 pr-4 py-3 bg-white border-2 border-[rgba(0,0,0,0.1)] rounded-[10px] text-slate-800 placeholder-[#9ca3af] focus:outline-none focus:border-[#007161] transition-colors font-['DM_Sans:9pt_Regular',sans-serif]"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        />
                    </div>

                    {/* Departments Grid */}
                    <div className="flex flex-col gap-12 sm:gap-16">
                        {filteredData.length > 0 ? (
                            filteredData.map((category) => (
                                <div key={category.category}>
                                    <h2
                                        className="font-['DM_Sans:Bold',sans-serif] text-[20px] sm:text-[24px] leading-[24px] sm:leading-[28px] text-slate-800 mb-6 sm:mb-8 border-b border-[rgba(0,0,0,0.1)] pb-4"
                                        style={{
                                            fontVariationSettings: "'opsz' 14",
                                        }}
                                    >
                                        {category.category}
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {category.departments.map((dept) => (
                                            <DepartmentCard
                                                key={dept.id}
                                                department={dept}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-[#5b5b5c] font-['DM_Sans:9pt_Regular',sans-serif] text-lg">
                                    No departments found matching "{searchQuery}"
                                </p>
                            </div>
                        )}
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
