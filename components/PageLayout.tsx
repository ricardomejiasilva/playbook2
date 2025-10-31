import { ReactNode } from 'react';
import { Header } from './Header';
import { Breadcrumb } from './Breadcrumb';
import { PageNavigation } from './PageNavigation';
import { Footer } from './Footer';
import { PageType } from '../types/navigation';

interface PageLayoutProps {
    children: ReactNode;
    currentPage: PageType;
    onNavigate: (page: PageType) => void;
    breadcrumb?: Array<{ label: string; page?: PageType }>;
    previousPage?: { label: string; page: PageType };
    nextPage?: { label: string; page: PageType };
    /** Set to true for pages like HomePage that don't need breadcrumb or navigation */
    isLandingPage?: boolean;
    /** Custom class for main tag - defaults to pt-[65px] */
    mainClassName?: string;
}

export function PageLayout({
    children,
    currentPage,
    onNavigate,
    breadcrumb,
    previousPage,
    nextPage,
    isLandingPage = false,
    mainClassName = 'pt-[65px]',
}: PageLayoutProps) {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header onNavigate={onNavigate} currentPage={currentPage} />
            {!isLandingPage && breadcrumb && (
                <Breadcrumb items={breadcrumb} onNavigate={onNavigate} />
            )}

            <main className={mainClassName}>{children}</main>

            {!isLandingPage && (previousPage || nextPage) && (
                <PageNavigation
                    previousPage={previousPage}
                    nextPage={nextPage}
                    onNavigate={onNavigate}
                />
            )}

            <Footer onNavigate={onNavigate} />
        </div>
    );
}
