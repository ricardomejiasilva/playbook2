import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DepartmentAction {
  title: string;
  description: string;
}

interface Department {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
  actions: DepartmentAction[];
  color: string;
}

interface CollapsibleDepartmentsProps {
  departments: Department[];
}

export function CollapsibleDepartments({ departments }: CollapsibleDepartmentsProps) {
  const [openDepartments, setOpenDepartments] = useState<Set<string>>(new Set());

  const toggleDepartment = (id: string) => {
    const newOpen = new Set(openDepartments);
    if (newOpen.has(id)) {
      newOpen.delete(id);
    } else {
      newOpen.add(id);
    }
    setOpenDepartments(newOpen);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {departments.map((dept) => {
        const isOpen = openDepartments.has(dept.id);
        
        return (
          <div
            key={dept.id}
            className="bg-white relative rounded-[14px] shrink-0 w-full overflow-hidden"
            style={{ border: "2px solid rgba(0,0,0,0.1)" }}
          >
            {/* Header Button */}
            <button
              onClick={() => toggleDepartment(dept.id)}
              className="w-full min-h-[80px] h-auto px-3 sm:px-6 py-4 flex items-center gap-3 sm:gap-4 hover:bg-gray-50 transition-colors"
            >
              {/* Icon */}
              <div
                className="relative rounded-[10px] shrink-0 size-[48px] flex items-center justify-center"
                style={{ backgroundColor: dept.color }}
              >
                {dept.icon}
              </div>

              {/* Title and Subtitle */}
              <div className="flex-1 text-left min-w-0">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] sm:leading-[24px] text-[14px] sm:text-[16px] text-slate-800" style={{ fontVariationSettings: "'opsz' 14" }}>
                  {dept.name}
                </p>
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[18px] sm:leading-[20px] text-[12px] sm:text-[14px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>
                  {dept.subtitle}
                </p>
              </div>

              {/* Chevron */}
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0"
              >
                <ChevronDown className="w-4 h-4 text-[#5b5b5c]" />
              </motion.div>
            </button>

            {/* Collapsible Content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-3 sm:px-6 pb-6">
                    {/* Description */}
                    <div className="mb-6">
                      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] text-[#5b5b5c] text-[16px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                        {dept.description}
                      </p>
                    </div>

                    {/* Actions */}
                    {dept.actions.length > 0 && (
                      <div className="flex flex-col gap-3">
                        {dept.actions.map((action, idx) => (
                          <div
                            key={idx}
                            className="relative pl-6"
                          >
                            <div
                              className="absolute left-0 top-0 bottom-0 w-1"
                              style={{ backgroundColor: dept.color }}
                            />
                            <div className="py-2">
                              <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[normal] text-[14px] text-slate-800 mb-1" style={{ fontVariationSettings: "'opsz' 14" }}>
                                {action.title}
                              </p>
                              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] text-[#5b5b5c] text-[14px]" style={{ fontVariationSettings: "'opsz' 9" }}>
                                {action.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
