'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageNavigation } from '@/components/PageNavigation';
import { getNavigationInfo } from '@/types/playbookNavigation';
import { ObtainableMarketsContent } from '@/components/ObtainableMarketsContent';

export default function PursueObtainableMarketsPage() {
    const navInfo = getNavigationInfo('pursue-obtainable-markets');

    return (
        <div className="min-h-screen bg-white">
            <Header
                currentPage="pursue-obtainable-markets"
            />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                {/* Content Container - matching site structure */}
                <div className="py-16">
                    <ObtainableMarketsContent />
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
