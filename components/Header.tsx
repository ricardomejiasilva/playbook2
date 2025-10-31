import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ClarkLogo } from "./ClarkLogo";
import { PageType, mainNavigation } from "../types/navigation";

interface HeaderProps {
  onNavigate?: (page: PageType) => void;
  currentPage?: PageType;
}

export function Header({ onNavigate, currentPage = "home" }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,22,40,0.9)] backdrop-blur-sm border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-8 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.("home")}
          className="flex items-center gap-3 hover:opacity-80 transition-all duration-200 hover:scale-[1.02]"
        >
          <ClarkLogo className="text-white" />
          <div className="h-6 border-l border-white/20 pl-3">
            <span className="text-white font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px]" style={{ fontVariationSettings: "'opsz' 14" }}>Playbook</span>
          </div>
        </button>

        <nav className="flex items-center gap-1">
          {mainNavigation.map((item) => {
            const isActive = currentPage === item.page || 
              item.children?.some(child => child.page === currentPage);
            
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => onNavigate?.(item.page)}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] flex items-center gap-1 relative group ${
                    isActive 
                      ? 'text-white bg-white/10' 
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontVariationSettings: "'opsz' 9" }}
                >
                  {item.label}
                  {item.children && item.children.length > 0 && (
                    <motion.div
                      animate={{ rotate: openDropdown === item.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-3 h-3" />
                    </motion.div>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#007161] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Dropdown Menu with Animation */}
                <AnimatePresence>
                  {item.children && item.children.length > 0 && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 bg-[#0a1628] border border-white/10 rounded-lg shadow-2xl min-w-[260px] py-1 backdrop-blur-sm overflow-hidden z-50"
                    >
                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                      
                      {item.children.map((child, index) => {
                        const isChildActive = currentPage === child.page;
                        return (
                          <motion.button
                            key={child.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.03 }}
                            onClick={() => {
                              onNavigate?.(child.page);
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-3 transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] relative group ${
                              isChildActive
                                ? 'text-white bg-[#007161]/20'
                                : 'text-white/90 hover:text-white hover:bg-white/10'
                            }`}
                            style={{ fontVariationSettings: "'opsz' 9" }}
                          >
                            <div className="flex items-center gap-2">
                              {isChildActive && (
                                <motion.div
                                  layoutId="activeDropdown"
                                  className="w-1 h-1 rounded-full bg-[#007161]"
                                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                              )}
                              <span className="group-hover:translate-x-1 transition-transform duration-200">{child.label}</span>
                            </div>
                            {/* Hover accent line */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#007161] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
