'use client';

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ExploreSection } from "@/components/ExploreSection";
import { FlywheelSection } from "@/components/FlywheelSection";
import { PrinciplesSection } from "@/components/PrinciplesSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="home" />
      <main className="pt-[65px]">
        <Hero />
        <ExploreSection />
        <FlywheelSection />
        <PrinciplesSection />
      </main>
      <Footer />
    </div>
  );
}
