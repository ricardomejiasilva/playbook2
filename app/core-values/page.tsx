'use client';

import { Suspense } from "react";
import { Header } from "@/components/Header";
import { PrinciplesHero } from "@/components/PrinciplesHero";
import { PrincipleCategory } from "@/components/PrincipleCategory";
import { LeadershipTraits } from "@/components/LeadershipTraits";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageNavigation } from "@/components/PageNavigation";
import { getNavigationInfo } from "@/types/playbookNavigation";
import svgPaths from "@/imports/svg-iavjxaax8g";
import { HashScrollHandler } from "@/components/HashScrollHandler";

const passionPrinciples = [
    {
        number: 1,
        title: "Discipline",
        description: "While business practices continue to evolve, our focus on what drives forward progress does not. We remain passionate about delivering excellence, demonstrating an entrepreneurial spirit, and being committed to always doing the right thing."
    },
    {
        number: 2,
        title: "Work Ethic",
        description: "As demonstrated as early as the initial efforts of Glenn and Lloyd Clark, work ethic is an essential component to building products, trust, and systems that continue to thrive for 50+ years."
    },
    {
        number: 3,
        title: "Grit",
        description: "Competition in an unknown space requires comfort with risk and setback, and unwavering faith in the talent of a team. We must remain forward thinking and be ready to 'weather the storm' to stay leaders in the industry."
    },
    {
        number: 4,
        title: "Critical Thinking",
        description: "We approach problems analytically, questioning assumptions and seeking evidence-based solutions. We encourage asking 'why' and challenge conventional wisdom to find better ways forward that benefit our customers."
    }
];

const rightThingPrinciples = [
    {
        number: 5,
        title: "Humility",
        description: "We remain grounded and recognize that there's always more to learn from others and our experiences. Great leaders and team members know that humility opens doors to growth, collaboration, and innovation."
    },
    {
        number: 6,
        title: "Extreme Ownership",
        description: "We take full responsibility for our actions and outcomes, refusing to make excuses. When something goes wrong, we own it. When something goes right, we share the credit. That's extreme ownership in action."
    },
    {
        number: 7,
        title: "Radical Candor",
        description: "We communicate honestly and directly, caring personally while challenging directly. Feedback is a gift—we deliver it with care and receive it with openness, fostering a culture of trust and continuous growth."
    },
    {
        number: 8,
        title: "Stewardship & Giving Back",
        description: "We recognize our responsibility to our community and commit to making a positive impact. Success is measured not just by what we achieve, but by how we contribute to the greater good and support the communities we serve."
    }
];

const entrepreneurialPrinciples = [
    {
        number: 9,
        title: "Frugality",
        description: "We are resourceful and efficient, maximizing value and minimizing waste. Frugality isn't about being cheap—it's about being smart with resources so we can invest in what truly matters to our customers and team."
    },
    {
        number: 10,
        title: "Calculated Risk",
        description: "We think like owners and embrace strategic risks based on data and analysis. Innovation requires risk—we take measured chances, learn quickly from both successes and failures, and adapt based on results."
    },
    {
        number: 11,
        title: "Adaptability & Innovation",
        description: "We embrace change and continuously evolve to meet new challenges and opportunities. The market changes, customers evolve, and we adapt. Innovation isn't optional—it's essential to our continued success and growth."
    },
    {
        number: 12,
        title: "Competition",
        description: "We channel competitive energy constructively, pushing ourselves and each other to improve. Healthy competition brings out our best—we compete externally to win and internally to grow stronger together."
    }
];

export default function PrinciplesPage() {
    const navInfo = getNavigationInfo("core-values");

    return (
        <div className="min-h-screen bg-white">
            <Suspense fallback={null}>
                <HashScrollHandler />
            </Suspense>
            <Header currentPage="core-values" />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                <PrinciplesHero />

                <PrincipleCategory
                    id="passion-for-excellence"
                    title="Passion for Excellence"
                    icon={
                        <svg className="w-8 h-8" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                            <g>
                                <path d={svgPaths.p1dee4500} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p1fa92f00} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p230c5e00} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                            </g>
                        </svg>
                    }
                    principles={passionPrinciples}
                />

                <PrincipleCategory
                    id="do-the-right-thing"
                    title="Do the Right Thing"
                    icon={
                        <svg className="w-8 h-8" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                            <g>
                                <path d={svgPaths.p27a3200} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p7001700} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p18f42980} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p2ee517c0} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                            </g>
                        </svg>
                    }
                    principles={rightThingPrinciples}
                />

                <PrincipleCategory
                    id="entrepreneurial-spirit"
                    title="Entrepreneurial Spirit"
                    icon={
                        <svg className="w-8 h-8" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                            <g>
                                <path d={svgPaths.p18cb7e80} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                                <path d={svgPaths.p26c56780} stroke="#007161" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                            </g>
                        </svg>
                    }
                    principles={entrepreneurialPrinciples}
                />

                <LeadershipTraits />

                <PageNavigation
                    previousPage={navInfo.previousPage}
                    nextPage={navInfo.nextPage}
                />
            </main>

            <Footer />
        </div>
    );
}
