import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ExploreSection } from "./components/ExploreSection";
import { FlywheelSection } from "./components/FlywheelSection";
import { PrinciplesSection } from "./components/PrinciplesSection";
import { Footer } from "./components/Footer";
import { PageType } from "./types/navigation";

interface HomePageProps {
  onNavigate: (page: PageType, hash?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} currentPage="home" />
      <main className="pt-[65px]">
        <Hero onNavigate={onNavigate} />
        <ExploreSection onNavigate={onNavigate} />
        <FlywheelSection />
        <PrinciplesSection onNavigate={onNavigate} />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
