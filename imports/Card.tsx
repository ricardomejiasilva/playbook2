function CardTitle() {
  return (
    <div className="absolute h-[24px] left-[26px] top-[26px] w-[1228px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        What is This Initiative?
      </p>
    </div>
  );
}

function InitiativeCostToServe() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="InitiativeCostToServe">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[1204px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Our Cost to Serve initiative focuses on systematically reducing operational expenses while maintaining or improving service quality. By optimizing distribution, leveraging technology, and implementing disciplined spend control, we create sustainable competitive advantages and free up resources for strategic investments.
      </p>
    </div>
  );
}

function InitiativeCostToServe1() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="InitiativeCostToServe">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[1166px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        This initiative is critical to our long-term success because it allows us to remain price-competitive, invest more in innovation and employee development, and weather economic challenges while continuing to grow.
      </p>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#2b4c55] h-[22px] left-0 rounded-[8px] top-0 w-[143.906px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[143.906px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Operational Efficiency
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-[#2b4c55] h-[22px] left-[151.91px] rounded-[8px] top-0 w-[144.844px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[144.844px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Technology Innovation
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#2b4c55] h-[22px] left-[304.75px] rounded-[8px] top-0 w-[126.062px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[126.062px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Financial Discipline
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function InitiativeCostToServe2() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="InitiativeCostToServe">
      <Badge />
      <Badge1 />
      <Badge2 />
    </div>
  );
}

function CardContent() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[16px] h-[190px] items-start left-[2px] px-[24px] py-0 top-[80px] w-[1276px]" data-name="CardContent">
      <InitiativeCostToServe />
      <InitiativeCostToServe1 />
      <InitiativeCostToServe2 />
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white relative rounded-[14px] size-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardTitle />
      <CardContent />
    </div>
  );
}