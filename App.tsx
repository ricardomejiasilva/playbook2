import { useState } from "react";
import HomePage from "./HomePage";
import PrinciplesPage from "./PrinciplesPage";
import ChannelsPage from "./ChannelsPage";
import ClarkNationalAccountsPage from "./ClarkNationalAccountsPage";
import CFSEPage from "./CFSEPage";
import RestaurantStorePage from "./RestaurantStorePage";
import WebstaurantStorePage from "./WebstaurantStorePage";
import CoreInitiativesPage from "./CoreInitiativesPage";
import LoweringCostToServePage from "./LoweringCostToServePage";
import ElevateCustomerExperiencePage from "./ElevateCustomerExperiencePage";
import PursueObtainableMarketsPage from "./PursueObtainableMarketsPage";
import DepartmentsOverviewPage from "./DepartmentsOverviewPage";
import ArchivesPage from "./ArchivesPage";
import PlaceholderPage from "./PlaceholderPage";
import { PageType } from "./types/navigation";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [pageHash, setPageHash] = useState<string | undefined>(undefined);

  const handleNavigate = (page: PageType, hash?: string) => {
    setCurrentPage(page);
    setPageHash(hash);
    window.scrollTo(0, 0);
  };

  // Render the appropriate page based on current route
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "core-values":
        return <PrinciplesPage onNavigate={handleNavigate} hash={pageHash} />;
      case "channels-overview":
        return <ChannelsPage onNavigate={handleNavigate} />;
      case "clark-national-accounts":
        return <ClarkNationalAccountsPage onNavigate={handleNavigate} />;
      case "cfse-11400":
        return <CFSEPage onNavigate={handleNavigate} />;
      case "the-restaurant-store":
        return <RestaurantStorePage onNavigate={handleNavigate} />;
      case "webstaurant-store":
        return <WebstaurantStorePage onNavigate={handleNavigate} />;
      case "core-initiatives-overview":
        return <CoreInitiativesPage onNavigate={handleNavigate} />;
      case "lowering-cost-to-serve":
        return <LoweringCostToServePage onNavigate={handleNavigate} />;
      case "elevate-customer-experience":
        return <ElevateCustomerExperiencePage onNavigate={handleNavigate} />;
      case "pursue-obtainable-markets":
        return <PursueObtainableMarketsPage onNavigate={handleNavigate} />;
      case "departments-forecasts-overview":
        return <DepartmentsOverviewPage onNavigate={handleNavigate} />;
      case "archives":
        return <ArchivesPage onNavigate={handleNavigate} />;
      default:
        return <PlaceholderPage currentPage={currentPage} onNavigate={handleNavigate} />;
    }
  };

  return renderPage();
}
