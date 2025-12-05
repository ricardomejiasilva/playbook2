'use client';

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageNavigation } from "@/components/PageNavigation";
import { PageType } from "@/types/navigation";

export default function PlaceholderPage() {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header currentPage="home" />

            <main className="flex-1 pt-[110px] flex items-center justify-center">
                <div className="text-center px-4">
                    <h1 className="font-['DM_Serif_Display:Regular'] text-[40px] text-slate-800 mb-4">
                        Coming Soon
                    </h1>
                    <p className="font-['DM_Sans:9pt_Regular',sans-serif] text-[18px] text-[#5b5b5c] max-w-[600px] mx-auto">
                        This page is currently under development. Please check back later for updates.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
