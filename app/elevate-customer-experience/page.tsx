'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PageNavigation } from '@/components/PageNavigation';
import { getNavigationInfo } from '@/types/playbookNavigation';
import { CustomerExperienceContent } from '@/components/CustomerExperienceContent';

export default function ElevateCustomerExperiencePage() {
    const navInfo = getNavigationInfo('elevate-customer-experience');

    return (
        <div className="min-h-screen bg-white">
            <Header
                currentPage="elevate-customer-experience"
            />
            <Breadcrumb items={navInfo.breadcrumb} />

            <main className="pt-[110px]">
                {/* Content Container - matching site structure */}
                <div className="py-16">
                    <CustomerExperienceContent />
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
