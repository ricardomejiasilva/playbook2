import { ClarkLogo } from "./ClarkLogo";
import { PageType } from "../types/navigation";

interface FooterProps {
  onNavigate?: (page: PageType) => void;
}

const quickLinks: { label: string; page: PageType }[] = [
  { label: "Overview", page: "company-overview" },
  { label: "Core Values", page: "core-values" },
  { label: "Clark Flywheel", page: "clark-flywheel" },
  { label: "Initiatives", page: "core-initiatives-overview" },
];

const resources: { label: string; page: PageType }[] = [
  { label: "Channels", page: "channels-overview" },
  { label: "Departments", page: "departments-forecasts-overview" },
  { label: "Archives", page: "archives" },
  { label: "Explore Playbook", page: "explore-playbook" },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0a1628] text-white py-12">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-8">
          {/* Logo and Description */}
          <div className="lg:col-span-6">
            <button 
              onClick={() => onNavigate?.("home")}
              className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity"
            >
              <ClarkLogo className="text-white" />
              <div className="h-6 border-l border-white/20 pl-3">
                <span className="text-white font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px]" style={{ fontVariationSettings: "'opsz' 14" }}>Playbook</span>
              </div>
            </button>
            <p className="text-white/70 max-w-md font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[16px] leading-[24px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Guided by our core values and strategic framework, we deliver exceptional service and solutions to our customers every day at Clark Associates.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] leading-[24px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button 
                    onClick={() => onNavigate?.(link.page)}
                    className="text-white/70 hover:text-white transition-colors font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" 
                    style={{ fontVariationSettings: "'opsz' 9" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-['DM_Sans:Bold',sans-serif] font-bold text-[16px] leading-[24px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>Resources</h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.label}>
                  <button 
                    onClick={() => onNavigate?.(link.page)}
                    className="text-white/70 hover:text-white transition-colors font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" 
                    style={{ fontVariationSettings: "'opsz' 9" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" style={{ fontVariationSettings: "'opsz' 9" }}>
            © 2025 Clark Associates. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/70 hover:text-white transition-colors font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px]" style={{ fontVariationSettings: "'opsz' 9" }}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
