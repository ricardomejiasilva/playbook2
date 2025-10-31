import { PageType } from "./navigation";

export interface PlaybookPage {
  page: PageType;
  label: string;
  breadcrumb: Array<{
    label: string;
    page?: PageType;
  }>;
  previousPage?: {
    label: string;
    page: PageType;
  };
  nextPage?: {
    label: string;
    page: PageType;
  };
}

export const playbookNavigation: Partial<Record<PageType, PlaybookPage>> = {
  "home": {
    page: "home",
    label: "Home",
    breadcrumb: [],
    nextPage: {
      label: "Foundational Principles",
      page: "core-values"
    }
  },
  "core-values": {
    page: "core-values",
    label: "Foundational Principles",
    breadcrumb: [
      { label: "Foundational Principles" }
    ],
    previousPage: {
      label: "Home",
      page: "home"
    },
    nextPage: {
      label: "Channels Overview",
      page: "channels-overview"
    }
  },
  "channels-overview": {
    page: "channels-overview",
    label: "Channels Overview",
    breadcrumb: [
      { label: "Channels", page: "channels-overview" },
      { label: "Overview" }
    ],
    previousPage: {
      label: "Foundational Principles",
      page: "core-values"
    },
    nextPage: {
      label: "WebstaurantStore",
      page: "webstaurant-store"
    }
  },
  "webstaurant-store": {
    page: "webstaurant-store",
    label: "WebstaurantStore",
    breadcrumb: [
      { label: "Channels", page: "channels-overview" },
      { label: "WebstaurantStore" }
    ],
    previousPage: {
      label: "Channels Overview",
      page: "channels-overview"
    },
    nextPage: {
      label: "The Restaurant Store",
      page: "the-restaurant-store"
    }
  },
  "the-restaurant-store": {
    page: "the-restaurant-store",
    label: "The Restaurant Store",
    breadcrumb: [
      { label: "Channels", page: "channels-overview" },
      { label: "The Restaurant Store" }
    ],
    previousPage: {
      label: "WebstaurantStore",
      page: "webstaurant-store"
    },
    nextPage: {
      label: "Clark National Accounts",
      page: "clark-national-accounts"
    }
  },
  "clark-national-accounts": {
    page: "clark-national-accounts",
    label: "Clark National Accounts",
    breadcrumb: [
      { label: "Channels", page: "channels-overview" },
      { label: "Clark National Accounts" }
    ],
    previousPage: {
      label: "The Restaurant Store",
      page: "the-restaurant-store"
    },
    nextPage: {
      label: "CFSE/11400",
      page: "cfse-11400"
    }
  },
  "cfse-11400": {
    page: "cfse-11400",
    label: "CFSE/11400",
    breadcrumb: [
      { label: "Channels", page: "channels-overview" },
      { label: "CFSE/11400" }
    ],
    previousPage: {
      label: "Clark National Accounts",
      page: "clark-national-accounts"
    },
    nextPage: {
      label: "Core Initiatives Overview",
      page: "core-initiatives-overview"
    }
  },
  "core-initiatives-overview": {
    page: "core-initiatives-overview",
    label: "Core Initiatives Overview",
    breadcrumb: [
      { label: "Core Initiatives", page: "core-initiatives-overview" },
      { label: "Overview" }
    ],
    previousPage: {
      label: "CFSE/11400",
      page: "cfse-11400"
    },
    nextPage: {
      label: "Lowering Our Cost to Serve",
      page: "lowering-cost-to-serve"
    }
  },
  "lowering-cost-to-serve": {
    page: "lowering-cost-to-serve",
    label: "Lowering Our Cost to Serve",
    breadcrumb: [
      { label: "Core Initiatives", page: "core-initiatives-overview" },
      { label: "Lowering Our Cost to Serve" }
    ],
    previousPage: {
      label: "Core Initiatives Overview",
      page: "core-initiatives-overview"
    },
    nextPage: {
      label: "Elevate Our Customer Experience",
      page: "elevate-customer-experience"
    }
  },
  "elevate-customer-experience": {
    page: "elevate-customer-experience",
    label: "Elevate Our Customer Experience",
    breadcrumb: [
      { label: "Core Initiatives", page: "core-initiatives-overview" },
      { label: "Elevate Our Customer Experience" }
    ],
    previousPage: {
      label: "Lowering Our Cost to Serve",
      page: "lowering-cost-to-serve"
    },
    nextPage: {
      label: "Pursue Obtainable Markets",
      page: "pursue-obtainable-markets"
    }
  },
  "pursue-obtainable-markets": {
    page: "pursue-obtainable-markets",
    label: "Pursue Obtainable Markets",
    breadcrumb: [
      { label: "Core Initiatives", page: "core-initiatives-overview" },
      { label: "Pursue Obtainable Markets" }
    ],
    previousPage: {
      label: "Elevate Our Customer Experience",
      page: "elevate-customer-experience"
    },
    nextPage: {
      label: "Departments Forecasts",
      page: "departments-forecasts-overview"
    }
  },
  "departments-forecasts-overview": {
    page: "departments-forecasts-overview",
    label: "Departments Forecasts",
    breadcrumb: [
      { label: "Departments Forecasts" }
    ],
    previousPage: {
      label: "Pursue Obtainable Markets",
      page: "pursue-obtainable-markets"
    },
    nextPage: {
      label: "Archives",
      page: "archives"
    }
  },
  "archives": {
    page: "archives",
    label: "Archives",
    breadcrumb: [
      { label: "Archives" }
    ],
    previousPage: {
      label: "Departments Forecasts",
      page: "departments-forecasts-overview"
    }
  }
};

// Helper function to get navigation info with fallback
export function getNavigationInfo(page: PageType): PlaybookPage {
  return playbookNavigation[page] || {
    page,
    label: "",
    breadcrumb: []
  };
}
