import { Header } from './components/Header';
import { ChannelDetailHero } from './components/ChannelDetailHero';
import { ChannelImageSection } from './components/ChannelImageSection';
import { ChannelMainContent } from './components/ChannelMainContent';
import { Footer } from './components/Footer';
import { Breadcrumb } from './components/Breadcrumb';
import { PageNavigation } from './components/PageNavigation';
import { PageType } from './types/navigation';
import { getNavigationInfo } from './types/playbookNavigation';
import svgPaths from './imports/svg-qrds0ro989';
// Figma asset imports removed - not compatible with webpack
// import img from "figma:asset/6cd48e743fd096ce58ef646c4610bd1486c1c800.png";
// import img1 from "figma:asset/15e4ae66a651028eea238eb9ddfb91ddc64db631.png";

interface RestaurantStorePageProps {
    onNavigate: (page: PageType) => void;
}

export default function RestaurantStorePage({
    onNavigate,
}: RestaurantStorePageProps) {
    // TRS Logo
    const logo = (
        <div className="w-[98.5px] h-[98.5px] rounded-[7.4px] relative overflow-hidden">
            {/* Figma asset images removed - not compatible with webpack */}
            <div className="absolute inset-0 bg-[#359668] rounded-[7.4px]" />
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
    );

    const sections = [
        {
            title: 'Our Niche',
            paragraphs: [
                'The Restaurant Store brings the convenience of retail shopping to foodservice professionals, offering immediate product availability and hands-on expert support.',
                'We serve independent restaurants and small chains with the flexibility and personal service they need to succeed.',
            ],
        },
        {
            title: 'Who We Serve',
            paragraphs: ['Our retail locations serve:'],
            list: [
                'Independent restaurants',
                'Small restaurant chains',
                'Catering operations',
                'Food trucks and mobile vendors',
                'Hospitality businesses',
            ],
            highlighted: true,
        },
    ];

    const swotData = {
        strengths: [
            {
                title: 'Retail Convenience',
                description:
                    'Immediate product availability and in-person shopping experience.',
            },
            {
                title: 'Expert Staff',
                description:
                    'Knowledgeable team providing hands-on support and advice.',
            },
            {
                title: 'Local Presence',
                description:
                    'Physical locations in key markets for customer convenience.',
            },
        ],
        weaknesses: [
            {
                title: 'Geographic Limitations',
                description: 'Limited by physical store locations.',
            },
            {
                title: 'Inventory Constraints',
                description:
                    'Space limitations compared to warehouse operations.',
            },
        ],
        opportunities: [
            {
                title: 'Store Expansion',
                description:
                    'Growth through new retail locations in strategic markets.',
            },
            {
                title: 'Omnichannel Integration',
                description:
                    'Enhanced digital experience complementing retail stores.',
            },
        ],
        threats: [
            {
                title: 'E-commerce Competition',
                description:
                    'Online competitors offering convenience and selection.',
            },
            {
                title: 'Real Estate Costs',
                description: 'Rising costs of retail locations in key markets.',
            },
        ],
    };

    const approachSections = [
        {
            title: 'Our Approach',
            paragraphs: [
                'We combine the convenience of retail shopping with expert knowledge and comprehensive product selection to help our customers find exactly what they need.',
            ],
        },
    ];

    const navInfo = getNavigationInfo('the-restaurant-store');

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            <Header
                onNavigate={onNavigate}
                currentPage="the-restaurant-store"
            />
            <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />

            <main className="pt-[110px]">
                <ChannelDetailHero
                    logo={logo}
                    tagline="Retail Convenience for Foodservice Professionals"
                />

                <ChannelImageSection />

                <ChannelMainContent
                    intro="The Restaurant Store provides direct-to-operator retail service for restaurant professionals with immediate product availability and hands-on support at convenient locations."
                    sections={sections}
                    swotData={swotData}
                    approachSections={approachSections}
                    ctaDescription="Visit your local Restaurant Store to experience our product selection and expert service firsthand."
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
