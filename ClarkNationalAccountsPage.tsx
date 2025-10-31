import { Header } from './components/Header';
import { ChannelDetailHero } from './components/ChannelDetailHero';
import { ChannelImageSection } from './components/ChannelImageSection';
import { ChannelMainContent } from './components/ChannelMainContent';
import { Footer } from './components/Footer';
import { Breadcrumb } from './components/Breadcrumb';
import { PageNavigation } from './components/PageNavigation';
import { PageType } from './types/navigation';
import { getNavigationInfo } from './types/playbookNavigation';

interface ClarkNationalAccountsPageProps {
    onNavigate: (page: PageType) => void;
}

export default function ClarkNationalAccountsPage({
    onNavigate,
}: ClarkNationalAccountsPageProps) {
    // CNA Logo - SVG paths missing from Figma export, using placeholder
    const logo = (
        <div className="bg-[#007161] rounded-[8.15px] w-[98.5px] h-[98.5px] flex items-center justify-center p-[16.82px]">
            <div className="w-full h-full bg-white/20 rounded-[4px]" />
        </div>
    );

    const sections = [
        {
            title: 'Our Niche',
            paragraphs: [
                'Clark National Accounts serves multi-location operators with complex supply chain needs across the country. We provide strategic support, customized programs, and dedicated service to the largest players in foodservice.',
                'From national restaurant chains to major healthcare systems, we bring the resources and expertise needed to support operations at scale.',
            ],
        },
        {
            title: 'Who We Serve',
            paragraphs: ['Our National Accounts team focuses on:'],
            list: [
                'Multi-unit restaurant chains (50+ locations)',
                'Healthcare systems and senior living operators',
                'Education and university dining programs',
                'Corporate dining and office food service',
                'Sports and entertainment venues',
            ],
            highlighted: true,
        },
    ];

    const swotData = {
        strengths: [
            {
                title: 'Strategic Relationships',
                description:
                    'Deep partnerships with major operators and decision-makers.',
            },
            {
                title: 'Customized Solutions',
                description:
                    'Tailored programs meeting unique requirements of large accounts.',
            },
            {
                title: 'National Scale',
                description:
                    'Ability to serve locations across the country consistently.',
            },
            {
                title: 'Dedicated Support',
                description:
                    "Specialized account teams focused on each customer's success.",
            },
        ],
        weaknesses: [
            {
                title: 'Complex Sales Cycles',
                description:
                    'Longer decision timelines with larger organizations.',
            },
            {
                title: 'Price Sensitivity',
                description: 'Heightened focus on pricing at enterprise scale.',
            },
        ],
        opportunities: [
            {
                title: 'Market Consolidation',
                description:
                    'Industry consolidation creating larger multi-unit operators.',
            },
            {
                title: 'Supply Chain Expertise',
                description:
                    'Increased demand for sophisticated supply chain partners.',
            },
            {
                title: 'Technology Integration',
                description:
                    'Digital tools enabling better service to national accounts.',
            },
        ],
        threats: [
            {
                title: 'Direct Manufacturer Relationships',
                description:
                    'Large operators working directly with manufacturers.',
            },
            {
                title: 'Competitive Pressure',
                description: 'Intense competition for major account business.',
            },
            {
                title: 'Economic Fluctuations',
                description:
                    'Large accounts adjusting strategies during economic changes.',
            },
        ],
    };

    const approachSections = [
        {
            title: 'Our Approach',
            paragraphs: [
                "We combine dedicated account management with the breadth of Clark's capabilities to deliver comprehensive solutions. Our team works as strategic partners to help national accounts optimize their supply chain, control costs, and achieve their business objectives.",
            ],
        },
    ];

    const navInfo = getNavigationInfo('clark-national-accounts');

    return (
        <div className="min-h-screen bg-white">
            <Header
                onNavigate={onNavigate}
                currentPage="clark-national-accounts"
            />
            <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />

            <main className="pt-[110px]">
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
                onNavigate={onNavigate}
            />

            <Footer onNavigate={onNavigate} />
        </div>
    );
}
