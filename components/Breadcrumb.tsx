import { ChevronRight } from 'lucide-react';
import { PageType } from '../types/navigation';

interface BreadcrumbProps {
    items: Array<{
        label: string;
        page?: PageType;
    }>;
    onNavigate: (page: PageType) => void;
}

export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
    if (!items || items.length === 0) return null;

    return (
        <nav className="fixed top-[65px] left-0 right-0 z-40 bg-white border-b border-[rgba(0,0,0,0.1)]">
            <div className="max-w-[1280px] mx-auto px-8 py-3">
                <ol className="flex items-center gap-2">
                    <li>
                        <button
                            onClick={() => onNavigate('home')}
                            className="font-['DM_Sans:9pt_Regular',sans-serif] text-[13px] text-[#5b5b5c] hover:text-[#007161] transition-colors"
                            style={{ fontVariationSettings: "'opsz' 9" }}
                        >
                            Home
                        </button>
                    </li>

                    {items.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                            <ChevronRight className="w-3.5 h-3.5 text-[#5b5b5c] opacity-50" />
                            {item.page && index < items.length - 1 ? (
                                <button
                                    onClick={() => onNavigate(item.page!)}
                                    className="font-['DM_Sans:9pt_Regular',sans-serif] text-[13px] text-[#5b5b5c] hover:text-[#007161] transition-colors"
                                    style={{
                                        fontVariationSettings: "'opsz' 9",
                                    }}
                                >
                                    {item.label}
                                </button>
                            ) : (
                                <span
                                    className="font-['DM_Sans:9pt_Regular',sans-serif] text-[13px] text-slate-800"
                                    style={{
                                        fontVariationSettings: "'opsz' 9",
                                    }}
                                >
                                    {item.label}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </nav>
    );
}
