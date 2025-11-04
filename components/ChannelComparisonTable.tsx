import { Check } from "lucide-react";

export function ChannelComparisonTable() {
  return (
    <section className="bg-white py-12 xs:py-16 sm:py-20 overflow-hidden w-full">
      <div className="max-w-[1280px] mx-auto px-4 xs:px-6 sm:px-8 w-full">
        {/* Section Header */}
        <div className="text-center mb-8 xs:mb-10 sm:mb-12">
          <div className="inline-block mb-1.5 xs:mb-2">
            <div className="bg-[#007161] rounded-lg px-[8px] xs:px-[9px] py-[2px] xs:py-[3px]">
              <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[11px] xs:text-[12px] leading-[14px] xs:leading-[16px] text-white text-center" style={{ fontVariationSettings: "'opsz' 14" }}>
                Detailed Comparison
              </p>
            </div>
          </div>
          <h2 className="font-['DM_Serif_Display:Regular'] not-italic text-[28px] xs:text-[32px] sm:text-[38px] md:text-[48px] leading-tight text-slate-800 mb-3 xs:mb-4">
            Channel Features & Services
          </h2>
          <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-thin text-[15px] xs:text-[16px] sm:text-[18px] md:text-[20px] leading-[24px] xs:leading-[26px] sm:leading-[28px] text-[#5b5b5c] max-w-[746px] mx-auto px-4" style={{ fontVariationSettings: "'opsz' 9" }}>
            Compare the features, services, and benefits across all our sales channels to find the best fit for your business.
          </p>
        </div>

        {/* Table */}
        <div className="border border-[rgba(0,0,0,0.1)] sm:border-2 rounded-xl sm:rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header Row 1 */}
              <thead>
                <tr className="bg-[#ddecec] border-b border-[rgba(0,0,0,0.1)]">
                  <th className="w-[210px] border-r border-[#d9d9d9]"></th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161] text-center" style={{ fontVariationSettings: "'opsz' 14" }}>
                      The Restaurant Store
                    </p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]" colSpan={3}>
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161] text-center" style={{ fontVariationSettings: "'opsz' 14" }}>
                      WebstaurantStore
                    </p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]" colSpan={3}>
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161] text-center" style={{ fontVariationSettings: "'opsz' 14" }}>
                      Clark National Accounts
                    </p>
                  </th>
                  <th className="px-4 py-3">
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161] text-center" style={{ fontVariationSettings: "'opsz' 14" }}>
                      CFSE/11400
                    </p>
                  </th>
                </tr>
                {/* Header Row 2 - Tiers */}
                <tr className="bg-[#f7f8fb] border-b border-[rgba(0,0,0,0.1)]">
                  <th className="border-r border-[#d9d9d9]"></th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>-</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>Non-Plus</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>Plus</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>Platinum</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>-</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>-</p>
                  </th>
                  <th className="px-4 py-3 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>-</p>
                  </th>
                  <th className="px-4 py-3">
                    <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[14px] leading-[20px] text-neutral-800 text-center" style={{ fontVariationSettings: "'opsz' 14" }}>-</p>
                  </th>
                </tr>
              </thead>

              <tbody>
                {/* Section: Target Customer Profile */}
                <tr className="bg-[rgba(0,113,97,0.1)] border-b border-[rgba(0,0,0,0.1)]">
                  <td colSpan={9} className="px-2 py-2">
                    <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[14px] leading-[20px] text-[#007161]" style={{ fontVariationSettings: "'opsz' 14" }}>
                      TARGET CUSTOMER PROFILE
                    </p>
                  </td>
                </tr>
                <tr className="border-b border-[rgba(0,0,0,0.1)]">
                  <td className="px-2 py-2 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>Description</p>
                  </td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td></td>
                </tr>
                <tr className="border-b border-[rgba(0,0,0,0.1)]">
                  <td className="px-2 py-2 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>Avg Spend/Range</p>
                  </td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td></td>
                </tr>
                <tr className="border-b border-[rgba(0,0,0,0.1)]">
                  <td className="px-2 py-2 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}># of Locations</p>
                  </td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td></td>
                </tr>
                <tr className="border-b border-[rgba(0,0,0,0.1)]">
                  <td className="px-2 py-2 border-r border-[#d9d9d9]">
                    <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>Primary Lead Source</p>
                  </td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td className="border-r border-[#d9d9d9]"></td>
                  <td></td>
                </tr>

                {/* Section: Enhanced Services */}
                <tr className="bg-[rgba(0,113,97,0.1)] border-b border-[rgba(0,0,0,0.1)]">
                  <td colSpan={9} className="px-2 py-2">
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161]" style={{ fontVariationSettings: "'opsz' 14" }}>
                      ENHANCED SERVICES
                    </p>
                  </td>
                </tr>
                {['Dedicated CS Rep', 'Free Shipping (Most Items)', 'Discounted Shipping', 'No Liftgate Fees', 'Priority Order Processing', 'Member/Special Pricing', 'Account Specific Promotions', 'Custom Product Warehousing', 'Opening Order Assistance', 'Terms (On Our Books)', 'Onsite Visits', 'New Store Equipment Packages', 'Onsite Support for New Packages'].map((feature) => (
                  <tr key={feature} className="border-b border-[rgba(0,0,0,0.1)]">
                    <td className="px-2 py-2 border-r border-[#d9d9d9]">
                      <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>{feature}</p>
                    </td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td></td>
                  </tr>
                ))}

                {/* Section: Enhanced Features */}
                <tr className="bg-[rgba(0,113,97,0.1)] border-b border-[rgba(0,0,0,0.1)]">
                  <td colSpan={9} className="px-2 py-2">
                    <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold text-[14px] leading-[20px] text-[#007161]" style={{ fontVariationSettings: "'opsz' 14" }}>
                      ENHANCED FEATURES
                    </p>
                  </td>
                </tr>
                {['Regional Inventory Awareness', 'Better Order Tracking', 'Multi Location Approval system', 'Sync w/ProcureNow Software'].map((feature) => (
                  <tr key={feature} className={feature === 'Sync w/ProcureNow Software' ? '' : 'border-b border-[rgba(0,0,0,0.1)]'}>
                    <td className="px-2 py-2 border-r border-[#d9d9d9]">
                      <p className="font-['DM_Sans:Bold',sans-serif] font-bold text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 14" }}>{feature}</p>
                    </td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td className="border-r border-[#d9d9d9]"></td>
                    <td></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="border-t border-[rgba(0,0,0,0.1)] py-4 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#00A63E]" />
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Available
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-[#fef9c2] rounded-lg px-[7px] py-[3px]">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[10px] leading-[15px] text-[#894b00]" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Testing
                </p>
              </div>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 9" }}>
                In Development
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-blue-100 rounded-lg px-[7px] py-[3px]">
                <p className="font-['DM_Sans:Medium',sans-serif] font-medium text-[10px] leading-[15px] text-[#193cb8]" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Future
                </p>
              </div>
              <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal text-[12px] leading-[16px] text-[#5b5b5c]" style={{ fontVariationSettings: "'opsz' 9" }}>
                Planned
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
