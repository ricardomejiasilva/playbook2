// Page types based on the sitemap
export type PageType =
  // Home
  | "home"

  // Company section
  | "company-overview"
  | "clark-flywheel"
  | "core-values"
  | "explore-playbook"

  // Channels section
  | "channels-overview"
  | "clark-national-accounts"
  | "cfse-11400"
  | "the-restaurant-store"
  | "webstaurant-store"

  // Core Initiatives section
  | "core-initiatives-overview"
  | "lowering-cost-to-serve"
  | "ai-and-process"
  | "spend-control"
  | "distribution-costs-sku"
  | "elevate-customer-experience"
  | "click-to-door"
  | "product-performance-qa"
  | "modern-merchant-organization"
  | "pursue-obtainable-markets"
  | "channel-initiatives"
  | "catalog-initiatives"

  // Departments Forecasts section
  | "departments-forecasts-overview"
  | "supply-chain-distribution"
  | "product-catalog-marketing"
  | "information-technology"
  | "business-services"
  | "charitable-foundation"
  | "content"
  | "customer-solutions"
  | "design-media"
  | "development"
  | "outbound-logistics"
  | "inbound-logistics"
  | "ready-kitchen-warranty"
  | "ops-support-services"
  | "order-optimization"
  | "search-engine-marketing"

  // Archives
  | "archives";

export interface NavigationItem {
  label: string;
  page: PageType;
  children?: NavigationItem[];
}

// Main navigation structure
export const mainNavigation: NavigationItem[] = [
  {
    label: "Foundational Principles",
    page: "core-values",
  },
  {
    label: "Channels",
    page: "channels-overview",
    children: [
      { label: "Clark National Accounts", page: "clark-national-accounts" },
      { label: "CFSE/11400", page: "cfse-11400" },
      { label: "The Restaurant Store", page: "the-restaurant-store" },
      { label: "WebstaurantStore", page: "webstaurant-store" },
    ],
  },
  {
    label: "Core Initiatives",
    page: "core-initiatives-overview",
    children: [
      { label: "Lowering our Cost to Serve", page: "lowering-cost-to-serve" },
      { label: "Elevate Customer Experience", page: "elevate-customer-experience" },
      { label: "Pursue Obtainable Markets", page: "pursue-obtainable-markets" },
    ],
  },
  {
    label: "Department Forecasts",
    page: "departments-forecasts-overview",
  },
  {
    label: "Archives",
    page: "archives",
  },
];

// Helper function to get page title
export function getPageTitle(page: PageType): string {
  const titles: Record<PageType, string> = {
    "home": "Clark Playbook",
    "company-overview": "Company Overview",
    "clark-flywheel": "Clark Flywheel",
    "core-values": "Foundational Principles",
    "explore-playbook": "Explore Playbook",
    "channels-overview": "Distribution Channels",
    "clark-national-accounts": "Clark National Accounts",
    "cfse-11400": "CFSE/11400",
    "the-restaurant-store": "The Restaurant Store",
    "webstaurant-store": "WebstaurantStore",
    "core-initiatives-overview": "Core Initiatives",
    "lowering-cost-to-serve": "Lowering our Cost to Serve",
    "ai-and-process": "AI and Process",
    "spend-control": "Spend Control",
    "distribution-costs-sku": "Distribution Costs and SKU Format/Sourcing",
    "elevate-customer-experience": "Elevate our Customer Experience",
    "click-to-door": "Click to Door",
    "product-performance-qa": "Product Performance & Quality Assurance",
    "modern-merchant-organization": "Modern Merchant Organization",
    "pursue-obtainable-markets": "Pursue Obtainable Markets",
    "channel-initiatives": "Channel Initiatives",
    "catalog-initiatives": "Catalog Initiatives",
    "departments-forecasts-overview": "Departments Forecasts",
    "supply-chain-distribution": "Supply Chain & Distribution",
    "product-catalog-marketing": "Product Catalog & Marketing",
    "information-technology": "Information Technology",
    "business-services": "Business Services",
    "charitable-foundation": "Charitable Foundation",
    "content": "Content",
    "customer-solutions": "Customer Solutions",
    "design-media": "Design & Media",
    "development": "Development",
    "outbound-logistics": "Outbound Logistics",
    "inbound-logistics": "Inbound Logistics",
    "ready-kitchen-warranty": "Ready Kitchen Warranty",
    "ops-support-services": "Ops & Ops Support Services",
    "order-optimization": "Order Optimization",
    "search-engine-marketing": "Search Engine Marketing",
    "archives": "Archives",
  };

  return titles[page];
}

export function getPageUrl(page: PageType): string {
  if (page === "home") return "/";
  return `/${page}`;
}
