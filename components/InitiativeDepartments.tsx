import { Package, Cpu, Briefcase, Truck, Store } from "lucide-react";

// Icon components that match the Figma designs
export const departmentIcons = {
  supplyChain: (
    <svg className="block size-6" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d="M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M7.5 4.20996L12 6.80996L16.5 4.20996" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M7.5 19.79V14.6L3 12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M21 12L16.5 14.6V19.79" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M3.27002 6.95996L12 12.01L20.73 6.95996" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M12 22.08V12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </svg>
  ),
  
  informationTechnology: (
    <svg className="block size-6" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d="M4 2V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M14 2V8H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M12 18V12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M9 15L12 12L15 15" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </svg>
  ),

  businessServices: (
    <svg className="block size-6" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d="M2 6C2 5.46957 2.21071 4.96086 2.58579 4.58579C2.96086 4.21071 3.46957 4 4 4H20C20.5304 4 21.0391 4.21071 21.4142 4.58579C21.7893 4.96086 22 5.46957 22 6V8C22 8.53043 21.7893 9.03914 21.4142 9.41421C21.0391 9.78929 20.5304 10 20 10H4C3.46957 10 2.96086 9.78929 2.58579 9.41421C2.21071 9.03914 2 8.53043 2 8V6Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M2 14C2 13.4696 2.21071 12.9609 2.58579 12.5858C2.96086 12.2107 3.46957 12 4 12H20C20.5304 12 21.0391 12.2107 21.4142 12.5858C21.7893 12.9609 22 13.4696 22 14V16C22 16.5304 21.7893 17.0391 21.4142 17.4142C21.0391 17.7893 20.5304 18 20 18H4C3.46957 18 2.96086 17.7893 2.58579 17.4142C2.21071 17.0391 2 16.5304 2 16V14Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M6 6H6.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M6 14H6.01" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M10 6H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M10 10H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M10 14H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M10 18H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </svg>
  ),
};

// Department data for "Lowering Our Cost to Serve" initiative
export const costToServeDepartments = [
  {
    id: "supply-chain",
    name: "Supply Chain & Distribution",
    subtitle: "Network optimization & inventory management",
    icon: departmentIcons.supplyChain,
    description: "Leading the network optimization efforts to reduce distribution costs and improve efficiency.",
    color: "#2b7fff",
    actions: [
      {
        title: "Distribution Network Analysis",
        description: "Conducting comprehensive analysis of distribution centers, routes, and inventory placement to identify cost-saving opportunities."
      },
      {
        title: "Inventory Optimization",
        description: "Implementing advanced inventory management systems to reduce carrying costs while maintaining service levels."
      }
    ]
  },
  {
    id: "information-technology",
    name: "Information Technology",
    subtitle: "Technology enablement & automation",
    icon: departmentIcons.informationTechnology,
    description: "Developing and implementing AI and automation solutions to streamline operations.",
    color: "#2b7fff",
    actions: [
      {
        title: "Process Automation",
        description: "Building automation tools for order processing, customer service, and administrative functions to reduce manual labor."
      },
      {
        title: "AI Solutions",
        description: "Deploying AI-powered systems for demand forecasting, pricing optimization, and operational decision-making."
      }
    ]
  },
  {
    id: "business-services",
    name: "Business Services",
    subtitle: "Budget accountability & vendor management",
    icon: departmentIcons.businessServices,
    description: "Establishing disciplined spend control processes and vendor management frameworks.",
    color: "#2b7fff",
    actions: [
      {
        title: "Spend Management",
        description: "Implementing rigorous budget tracking and approval processes to ensure accountability across all departments."
      },
      {
        title: "Vendor Optimization",
        description: "Negotiating better terms with vendors and consolidating suppliers to achieve economies of scale."
      }
    ]
  }
];

// Department data for "Elevate Our Customer Experience" initiative
export const customerExperienceDepartments = [
  {
    id: "outbound-logistics",
    name: "Outbound Logistics",
    subtitle: "Delivery performance & order tracking",
    icon: <Truck className="w-6 h-6 text-white" />, // replace with your outbound icon if available
    description:
      "Ensuring reliable, on-time delivery and providing customers with visibility into their orders.",
    color: "#ad46ff",
    actions: [
      {
        title: "Delivery Performance",
        description:
          "Improving on-time delivery rates through better routing, carrier management, and proactive exception handling.",
      },
      {
        title: "Order Tracking",
        description:
          "Providing real-time tracking information and proactive delivery updates to keep customers informed.",
      },
    ],
  },
  {
    id: "inbound-logistics",
    name: "Inbound Logistics",
    subtitle: "Quality inspection & supplier standards",
    icon: <Package className="w-6 h-6 text-white" />, // replace with inbound icon if available
    description:
      "Managing supplier quality and ensuring products meet standards before reaching customers.",
    color: "#ad46ff",
    actions: [
      {
        title: "Quality Inspection",
        description:
          "Implementing comprehensive receiving inspection processes to catch quality issues before products reach customers.",
      },
      {
        title: "Supplier Standards",
        description:
          "Working with suppliers to establish and enforce quality standards and conduct regular performance reviews.",
      },
    ],
  },
  {
    id: "product-catalog-cx",
    name: "Product, Catalog & Marketing",
    subtitle: "Product quality & performance",
    icon: <Package className="w-6 h-6 text-white" />,
    description:
      "Ensuring product quality and implementing comprehensive quality assurance processes.",
    color: "#ad46ff",
    actions: [
      {
        title: "Quality Assurance Program",
        description:
          "Establishing rigorous product testing and quality standards to reduce defects and returns.",
      },
      {
        title: "Product Performance Monitoring",
        description:
          "Tracking product performance metrics and customer feedback to continuously improve offerings.",
      },
    ],
  },
];


// Department data for "Pursue Obtainable Markets" initiative
export const obtainableMarketsDepartments = [
  {
    id: "channel-leadership",
    name: "Channel Leadership Teams",
    subtitle: "Market expansion & customer acquisition",
    description: "Identifying and executing growth opportunities within each distribution channel.",
    icon: <Store className="w-6 h-6 text-white" />,
    color: "#00c950",
    actions: [
      {
        title: "Market Expansion",
        description: "Evaluating new geographic markets and customer segments for channel expansion, including Restaurant Store location opportunities."
      },
      {
        title: "Customer Acquisition",
        description: "Developing targeted strategies to attract new customers and increase penetration in underserved segments."
      }
    ]
  },
  {
    id: "product-catalog-marketing",
    name: "Product Catalog & Marketing",
    subtitle: "Category expansion & private label development",
    description: "Expanding and optimizing product assortment to meet customer needs in target markets.",
     
        icon: <Package className="w-6 h-6 text-white" />,

    color: "#00c950",
    actions: [
      {
        title: "Category Expansion",
        description: "Identifying high-potential product categories and expanding offerings to become a more complete solution provider."
      },
      {
        title: "Private Label Development",
        description: "Developing private label products to provide better value and differentiate our assortment."
      },
      {
        title: "Market Trend Analysis",
        description: "Staying ahead of market trends by identifying emerging products and innovative solutions customers need."
      }
    ]
  },
  // {
  //   id: "channels-obtainable",
  //   name: "Channel Teams",
  //   subtitle: "Market expansion & penetration",
  //   icon: <Briefcase className="w-6 h-6 text-white" />,
  //   description: "Identifying and pursuing new customer segments and geographic markets.",
  //   color: "#00c950",
  //   actions: [
  //     {
  //       title: "Market Analysis",
  //       description: "Conducting research to identify underserved markets and customer segments with high growth potential."
  //     },
  //     {
  //       title: "Channel Strategy",
  //       description: "Developing targeted strategies for each channel to maximize market penetration and customer acquisition."
  //     }
  //   ]
  // },
  // {
  //   id: "catalog-obtainable",
  //   name: "Catalog & Product",
  //   subtitle: "Product expansion & assortment",
  //   icon: <Package className="w-6 h-6 text-white" />,
  //   description: "Expanding product offerings to serve new markets and customer needs.",
  //   color: "#00c950",
  //   actions: [
  //     {
  //       title: "Assortment Expansion",
  //       description: "Adding new product categories and brands that appeal to target customer segments."
  //     },
  //     {
  //       title: "Market-Specific SKUs",
  //       description: "Curating product selections tailored to regional preferences and market demands."
  //     }
  //   ]
  // },
  // {
  //   id: "marketing-obtainable",
  //   name: "Marketing & Sales",
  //   subtitle: "Customer acquisition & growth",
  //   icon: <Cpu className="w-6 h-6 text-white" />,
  //   description: "Driving customer acquisition and brand awareness in target markets.",
  //   color: "#00c950",
  //   actions: [
  //     {
  //       title: "Targeted Campaigns",
  //       description: "Creating marketing campaigns designed to reach and convert customers in new market segments."
  //     },
  //     {
  //       title: "Sales Enablement",
  //       description: "Equipping sales teams with tools, training, and resources to effectively serve new markets."
  //     }
  //   ]
  // }
];

