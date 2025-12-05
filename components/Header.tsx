import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ClarkLogo } from "./ClarkLogo";
import { PageType, mainNavigation, getPageUrl } from "../types/navigation";

interface HeaderProps {
  currentPage?: PageType;
}

export function Header({ currentPage = "home" }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,22,40,0.9)] backdrop-blur-sm border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-2.5 xs:py-3 sm:py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 hover:opacity-80 transition-all duration-200 hover:scale-[1.02] z-50"
        >
          <ClarkLogo className="text-white" />
          <div className="h-4 xs:h-5 sm:h-6 border-l border-white/20 pl-1.5 xs:pl-2 sm:pl-3">
            <span className="text-white font-['DM_Sans:Medium',sans-serif] font-medium text-[11px] xs:text-[12px] sm:text-[14px] leading-[16px] xs:leading-[18px] sm:leading-[20px]" style={{ fontVariationSettings: "'opsz' 14" }}>Playbook</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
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
                <Link
                  href={getPageUrl(item.page)}
                  className={`px-3 xl:px-4 py-2 rounded-lg transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[13px] xl:text-[14px] leading-[20px] flex items-center gap-1 relative group ${isActive
                      ? 'text-white bg-white/10'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  style={{ fontVariationSettings: "'opsz' 9" }}
                  onClick={(e) => {
                    if (item.children && item.children.length > 0) {
                      e.preventDefault();
                    }
                  }}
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
                </Link>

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
                          <Link
                            key={child.label}
                            href={getPageUrl(child.page)}
                            onClick={() => setOpenDropdown(null)}
                          >
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.03 }}
                              className={`w-full text-left px-4 py-3 transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[14px] leading-[20px] relative group ${isChildActive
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
                            </motion.div>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 xs:p-2 text-white hover:bg-white/10 rounded-lg transition-colors z-50"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 xs:w-6 xs:h-6" /> : <Menu className="w-5 h-5 xs:w-6 xs:h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[rgba(10,22,40,0.98)] backdrop-blur-sm border-t border-white/10 overflow-hidden"
          >
            <nav className="max-w-[1280px] mx-auto px-3 xs:px-4 sm:px-6 py-3 xs:py-4 space-y-1 max-h-[calc(100vh-60px)] xs:max-h-[calc(100vh-70px)] sm:max-h-[calc(100vh-80px)] overflow-y-auto">
              {mainNavigation.map((item) => {
                const isActive = currentPage === item.page ||
                  item.children?.some(child => child.page === currentPage);
                const hasChildren = item.children && item.children.length > 0;

                return (
                  <div key={item.label} className="space-y-1">
                    {hasChildren ? (
                      <button
                        onClick={() => setMobileOpenDropdown(mobileOpenDropdown === item.label ? null : item.label)}
                        className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 rounded-lg transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[13px] xs:text-[14px] leading-[18px] xs:leading-[20px] flex items-center justify-between ${isActive
                            ? 'text-white bg-white/10'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                          }`}
                        style={{ fontVariationSettings: "'opsz' 9" }}
                      >
                        <span>{item.label}</span>
                        <motion.div
                          animate={{ rotate: mobileOpenDropdown === item.label ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                        </motion.div>
                      </button>
                    ) : (
                      <Link
                        href={getPageUrl(item.page)}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`w-full px-3 xs:px-4 py-2.5 xs:py-3 rounded-lg transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[13px] xs:text-[14px] leading-[18px] xs:leading-[20px] flex items-center justify-between ${isActive
                            ? 'text-white bg-white/10'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                          }`}
                        style={{ fontVariationSettings: "'opsz' 9" }}
                      >
                        <span>{item.label}</span>
                      </Link>
                    )}

                    {/* Mobile Dropdown */}
                    <AnimatePresence>
                      {hasChildren && mobileOpenDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="pl-2 xs:pl-3 sm:pl-4 space-y-1 overflow-hidden"
                        >
                          {item.children!.map((child) => {
                            const isChildActive = currentPage === child.page;
                            return (
                              <Link
                                key={child.label}
                                href={getPageUrl(child.page)}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  setMobileOpenDropdown(null);
                                }}
                                className={`w-full text-left px-3 xs:px-4 py-2 xs:py-2.5 rounded-lg transition-all duration-200 font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] xs:text-[13px] sm:text-[14px] leading-[18px] xs:leading-[19px] sm:leading-[20px] flex items-center gap-2 ${isChildActive
                                    ? 'text-white bg-[#007161]/20'
                                    : 'text-white/80 hover:text-white hover:bg-white/10'
                                  }`}
                                style={{ fontVariationSettings: "'opsz' 9" }}
                              >
                                {isChildActive && (
                                  <div className="w-1 h-1 rounded-full bg-[#007161]" />
                                )}
                                <span>{child.label}</span>
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
