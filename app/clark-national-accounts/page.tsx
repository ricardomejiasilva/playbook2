'use client';

import { Header } from '@/components/Header';
import { ChannelDetailHero } from '@/components/ChannelDetailHero';
import { ChannelImageSection } from '@/components/ChannelImageSection';
import { ChannelMainContent } from '@/components/ChannelMainContent';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageNavigation } from '@/components/PageNavigation';
import { getNavigationInfo } from '@/types/playbookNavigation';

export default function ClarkNationalAccountsPage() {
    // CNA Logo - Using actual logo image
    const logo = (
        <div className="flex items-center gap-3 xs:gap-3.5 sm:gap-4">
            {/* CNA Logo Image */}
            <img
                src="/images/cna-logo.png"
                alt="CNA Logo"
                className="h-[60px] xs:h-[75px] sm:h-[90px] md:h-[100px] w-auto"
            />

            {/* Text beside logo */}
            <div className="flex flex-col justify-center">
                <span className="font-['DM_Sans',sans-serif] text-[18px] xs:text-[22px] sm:text-[25px] md:text-[28px] leading-[22px] xs:leading-[26px] sm:leading-[29px] md:leading-[32px] text-[#6b7280]">
                    Clark
                </span>
                <span className="font-['DM_Sans',sans-serif] font-bold text-[18px] xs:text-[22px] sm:text-[25px] md:text-[28px] leading-[22px] xs:leading-[26px] sm:leading-[29px] md:leading-[32px] text-[#2b4557]">
                    National
                </span>
                <span className="font-['DM_Sans',sans-serif] font-bold text-[18px] xs:text-[22px] sm:text-[25px] md:text-[28px] leading-[22px] xs:leading-[26px] sm:leading-[29px] md:leading-[32px] text-[#2b4557]">
                    Accounts.
                </span>
            </div>
        </div>
    );

    const sections = [
        {
            title: 'Our Niche',
            paragraphs: [
                'We help enterprise customers optimize their supply chain, reduce costs, and maintain consistency across all locations through strategic partnerships and dedicated support.',
                'This channel represents a critical component of our multi-channel strategy, allowing us to serve diverse customer needs while maintaining operational efficiency and delivering consistent value across all touchpoints.',
            ],
        },
        {
            title: 'Who We Serve',
            paragraphs: [
                'Our customer base spans a diverse range of foodservice operations, each with unique needs and requirements. We\'ve developed specialized capabilities to serve these segments effectively:',
            ],
            list: [
                'National restaurant chains',
                'Multi-unit operators (50+ locations)',
                'Healthcare systems',
                'Educational institutions',
                'Corporate dining programs',
            ],
            highlighted: true,
        },
    ];


    const swotData = {
        strengths: [
            {
                title: 'Skilled Workforce',
                description: 'Highly–talented and experienced team of professionals.',
            },
            {
                title: 'Robust Distribution Network',
                description: 'Strong logistics and distribution channels to support nationwide operations.',
            },
            {
                title: 'Advanced Platform',
                description: 'Innovative technology infrastructure that supports growth and efficiency.',
            },
            {
                title: 'Reporting Capabilities',
                description:
                    'Ability to deliver comprehensive, customized, and actionable data and reporting to clients for enhanced decision-making.',
            },
            {
                title: 'Industry Knowledge',
                description: 'Deep expertise in FSE and key market segments.',
            },
        ],

        weaknesses: [
            {
                title: 'Invoicing & Payment Processing',
                description:
                    'Complex payment processes that could be streamlined for greater efficiency and reduced customer friction.',
            },
            {
                title: 'Lack of Deep Vendor Relationships',
                description:
                    'Opportunity to build more direct relationships with vendors for better pricing and flexibility.',
            },
            {
                title: 'Understanding Cost to Serve',
                description:
                    'Need to develop a deeper comprehension of how to manage our internal and external costs, as well as how we can influence customer behaviors to drive down our costs and improve margins.',
            },
        ],

        opportunities: [
            {
                title: 'Talent Expansion',
                description:
                    'Hiring and training initiatives to broaden industry segment knowledge and expand expertise.',
            },
            {
                title: 'Introducing CNA 2.0',
                description:
                    'Establishing a clear and impactful brand presence in the market to elevate CNA’s visibility and reputation.',
            },
            {
                title: 'Building Stronger Vendor Relationships',
                description:
                    'Developing deeper, more strategic relationships with key vendors to secure competitive advantages and optimize cost structures.',
            },
            {
                title: 'Forecasting Competitors & Market Strength',
                description:
                    'Leveraging industry insights to forecast competitor activity and position Clark National Accounts as a market leader.',
            },
        ],

        threats: [
            {
                title: 'Technology Competition',
                description:
                    'Potential risks from competitors investing heavily in technology, which could erode our market leadership.',
            },
            {
                title: 'Extended ROI Timelines',
                description:
                    'Difficulty in securing additional investment due to the often–extended timelines for some programs to become profitable, potentially limiting growth opportunities and hindering innovation.',
            },
            {
                title: 'Delivery Costs and Logistics',
                description:
                    'Rising warehousing and logistics costs are increasing the cost to serve, challenging our ability to maintain competitive pricing – a challenge that tightens our margins and affects our market positioning.',
            },
        ],
    };


    const approachSections = [
        {
            title: 'Our Approach',
            paragraphs: [
                "Our approach is built on deep understanding of customer needs, continuous innovation, and operational excellence. We combine industry expertise with modern technology to deliver solutions that help our customers succeed.",
                "Every interaction is an opportunity to demonstrate our commitment to quality, reliability, and customer success. We measure our performance not just by what we sell, but by the value we create and the relationships we build.",
            ],
        },
    ];

    const navInfo = getNavigationInfo('clark-national-accounts');

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Header
                currentPage="clark-national-accounts"
            />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px] overflow-x-hidden w-full">
                <ChannelDetailHero
                    logo={logo}
                    tagline="Strategic Partnerships for Supply Chain Success"
                />

                <ChannelImageSection />

                <ChannelMainContent
                    intro="Clark National Accounts serves the largest foodservice operators with comprehensive solutions tailored to their scale and complexity. We provide strategic partnerships that deliver value through volume pricing, dedicated support, and customized programs."
                    sections={sections}
                    swotData={swotData}
                    approachSections={approachSections}
                    ctaDescription="Discover how Clark National Accounts can help your operation succeed. Connect with our team to explore solutions tailored to your specific needs."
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
