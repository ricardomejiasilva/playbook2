'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageNavigation } from '@/components/PageNavigation';
import { getNavigationInfo } from '@/types/playbookNavigation';
import { LoweringCostContent } from '@/components/LoweringCostContent';

export default function LoweringCostToServePage() {
    const navInfo = getNavigationInfo('lowering-cost-to-serve');

    return (
        <div className="min-h-screen bg-white">
            <Header
                currentPage="lowering-cost-to-serve"
            />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                {/* Content Container - matching site structure */}
                <div className="max-w-[1280px] mx-auto px-8 py-16">
                    <LoweringCostContent />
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
