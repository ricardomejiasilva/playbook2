import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Breadcrumb } from './components/Breadcrumb';
import { PageNavigation } from './components/PageNavigation';
import { PageType } from './types/navigation';
import { getNavigationInfo } from './types/playbookNavigation';
import { ObtainableMarketsContent } from './components/ObtainableMarketsContent';

interface PursueObtainableMarketsPageProps {
    onNavigate: (page: PageType) => void;
}

export default function PursueObtainableMarketsPage({
    onNavigate,
}: PursueObtainableMarketsPageProps) {
    const navInfo = getNavigationInfo('pursue-obtainable-markets');

    return (
        <div className="min-h-screen bg-white">
            <Header
                onNavigate={onNavigate}
                currentPage="pursue-obtainable-markets"
            />
            <Breadcrumb items={navInfo.breadcrumb} onNavigate={onNavigate} />

            <main className="pt-[110px]">
                {/* Content Container - matching site structure */}
                <div className="max-w-[1280px] mx-auto px-8 py-16">
                    <ObtainableMarketsContent />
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
