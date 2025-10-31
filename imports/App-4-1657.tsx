import svgPaths from "./svg-7lwbdp105z";

function Badge() {
  return (
    <div className="absolute bg-[#007161] h-[22px] left-0 rounded-[8px] top-[2px] w-[162.734px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[162.734px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Annual Updates
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[48px] left-0 top-[40px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-slate-800 top-0 whitespace-pre">Archives</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[56px] left-0 top-[104px] w-[768px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#5b5b5c] text-[20px] top-0 w-[726px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`View previous Annual Updates from our distribution channels and core services teams. `}</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[160px] left-0 top-0 w-[1280px]" data-name="Container">
      <Badge />
      <Heading />
      <Paragraph />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-slate-800 top-0 w-[382px]">2025 Annual Updates</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Distribution channels and core services
      </p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[60px] relative shrink-0 w-[461.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[60px] items-start relative w-[461.859px]">
        <Heading1 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M6 9L12 15L18 9" id="Vector" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Archives() {
  return (
    <div className="absolute box-border content-stretch flex h-[108px] items-center justify-between left-0 px-[24px] py-0 top-0 w-[1276px]" data-name="Archives">
      <Container1 />
      <Icon />
    </div>
  );
}

function PrimitiveButton() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Primitive.button">
      <Archives />
    </div>
  );
}

function PrimitiveDiv() {
  return <div className="bg-[rgba(0,0,0,0.1)] h-px shrink-0 w-full" data-name="Primitive.div" />;
}

function Heading2() {
  return (
    <div className="h-[28.797px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[#5b5b5c] text-[24px] text-nowrap top-[-1px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Distribution Channels
      </p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p33c1b680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.pd438b00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2fb16300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard() {
  return (
    <div className="absolute bg-[#00a9a5] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon1 />
    </div>
  );
}

function CardTitle() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[243px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        WebstaurantStore
      </p>
    </div>
  );
}

function CardDescription() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[243px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Storefront Annual Updates
      </p>
    </div>
  );
}

function CardHeader() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[291px]" data-name="CardHeader">
      <ArchiveCard />
      <CardTitle />
      <CardDescription />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[59.22px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[243px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon2 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[89.22px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card() {
  return (
    <div className="[grid-area:1_/_1] bg-white relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader />
      <SlotClone />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p8095140} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p34a027c0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p17181500} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M2 7H22" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p1827a4c0} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard1() {
  return (
    <div className="absolute bg-[#00665e] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon3 />
    </div>
  );
}

function CardTitle1() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[243px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        The Restaurant Store
      </p>
    </div>
  );
}

function CardDescription1() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[243px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Retail Channel Annual Updates
      </p>
    </div>
  );
}

function CardHeader1() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[291px]" data-name="CardHeader">
      <ArchiveCard1 />
      <CardTitle1 />
      <CardDescription1 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[59.22px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone1() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[243px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon4 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[89.22px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card1() {
  return (
    <div className="[grid-area:1_/_2] bg-white relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader1 />
      <SlotClone1 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.pfb16970} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p13754d00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p281e4940} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 6H14" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 10H14" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 14H14" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 18H14" id="Vector_7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard2() {
  return (
    <div className="absolute bg-[#4a5568] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon5 />
    </div>
  );
}

function CardTitle2() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[243px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`CFSE & 11400`}</p>
    </div>
  );
}

function CardDescription2() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[243px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Food Service Equipment Strategy
      </p>
    </div>
  );
}

function CardHeader2() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[291px]" data-name="CardHeader">
      <ArchiveCard2 />
      <CardTitle2 />
      <CardDescription2 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-[59.22px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone2() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[243px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon6 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[89.22px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card2() {
  return (
    <div className="[grid-area:1_/_3] bg-white relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader2 />
      <SlotClone2 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.pfb16970} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p13754d00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p281e4940} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 6H14" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 10H14" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 14H14" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 18H14" id="Vector_7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard3() {
  return (
    <div className="absolute bg-blue-900 content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon7 />
    </div>
  );
}

function CardTitle3() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[243px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        National Accounts
      </p>
    </div>
  );
}

function CardDescription3() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[243px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Enterprise B2B Annual Updates
      </p>
    </div>
  );
}

function CardHeader3() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[291px]" data-name="CardHeader">
      <ArchiveCard3 />
      <CardTitle3 />
      <CardDescription3 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[59.22px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone3() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[243px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon8 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[89.22px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card3() {
  return (
    <div className="[grid-area:1_/_4] bg-white relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader3 />
      <SlotClone3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="gap-[16px] grid grid-cols-[repeat(4,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] h-[236px] relative shrink-0 w-full" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[280.797px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Container2 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[28.797px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[#5b5b5c] text-[24px] text-nowrap top-[-1px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Core Services
      </p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p22caafc0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p33d8b700} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard4() {
  return (
    <div className="absolute bg-[#007161] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon9 />
    </div>
  );
}

function CardTitle4() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[346.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Business Services
      </p>
    </div>
  );
}

function CardDescription4() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[346.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Finance, legal, compliance
      </p>
    </div>
  );
}

function CardHeader4() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[394.656px]" data-name="CardHeader">
      <ArchiveCard4 />
      <CardTitle4 />
      <CardDescription4 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[111.05px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone4() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[346.656px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon10 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[141.05px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card4() {
  return (
    <div className="absolute bg-white h-[236px] left-0 rounded-[14px] top-0 w-[398.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader4 />
      <SlotClone4 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p1d820380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p27451300} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2981fe00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p161d4800} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard5() {
  return (
    <div className="absolute bg-violet-600 content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon11 />
    </div>
  );
}

function CardTitle5() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[346.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Employee Services
      </p>
    </div>
  );
}

function CardDescription5() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[346.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        HR, benefits, people ops
      </p>
    </div>
  );
}

function CardHeader5() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[394.672px]" data-name="CardHeader">
      <ArchiveCard5 />
      <CardTitle5 />
      <CardDescription5 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[111.06px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone5() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[346.672px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon12 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[141.06px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card5() {
  return (
    <div className="absolute bg-white h-[236px] left-[414.66px] rounded-[14px] top-0 w-[398.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader5 />
      <SlotClone5 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M12 2V22" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2ba0dca0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard6() {
  return (
    <div className="absolute bg-[#007161] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon13 />
    </div>
  );
}

function CardTitle6() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[346.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Procurement
      </p>
    </div>
  );
}

function CardDescription6() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[346.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Sourcing, vendor management
      </p>
    </div>
  );
}

function CardHeader6() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[394.656px]" data-name="CardHeader">
      <ArchiveCard6 />
      <CardTitle6 />
      <CardDescription6 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[111.05px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone6() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[346.656px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon14 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[141.05px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card6() {
  return (
    <div className="absolute bg-white h-[236px] left-[829.33px] rounded-[14px] top-0 w-[398.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader6 />
      <SlotClone6 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3b60e6c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M20.054 15.987H3.946" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard7() {
  return (
    <div className="absolute bg-blue-900 content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <Icon15 />
    </div>
  );
}

function CardTitle7() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[346.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`Technology & Marketing`}</p>
    </div>
  );
}

function CardDescription7() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[346.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        IT infrastructure, marketing
      </p>
    </div>
  );
}

function CardHeader7() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[394.656px]" data-name="CardHeader">
      <ArchiveCard7 />
      <CardTitle7 />
      <CardDescription7 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-[111.05px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone7() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[346.656px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon16 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[141.05px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card7() {
  return (
    <div className="absolute bg-white h-[236px] left-0 rounded-[14px] top-[252px] w-[398.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader7 />
      <SlotClone7 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3f86cd40} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArchiveCard8() {
  return (
    <div className="absolute bg-white box-border content-stretch flex items-center justify-center left-[24px] p-[2px] rounded-[10px] size-[48px] top-[24px]" data-name="ArchiveCard">
      <div aria-hidden="true" className="absolute border-2 border-[#007161] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Icon17 />
    </div>
  );
}

function CardTitle8() {
  return (
    <div className="absolute h-[20px] left-[24px] top-[90px] w-[346.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-0 text-[16px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Community Outreach
      </p>
    </div>
  );
}

function CardDescription8() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[116px] w-[346.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Foundation, community programs
      </p>
    </div>
  );
}

function CardHeader8() {
  return (
    <div className="absolute h-[152px] left-[2px] top-[2px] w-[394.672px]" data-name="CardHeader">
      <ArchiveCard8 />
      <CardTitle8 />
      <CardDescription8 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-[111.06px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 12V8" id="Vector_3" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 10L8 12L10 10" id="Vector_4" stroke="var(--stroke-0, #1E293B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone8() {
  return (
    <div className="absolute bg-white h-[32px] left-[26px] rounded-[8px] top-[178px] w-[346.672px]" data-name="SlotClone">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Icon18 />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[141.06px] text-[14px] text-nowrap text-slate-800 top-[6px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download PDF
      </p>
    </div>
  );
}

function Card8() {
  return (
    <div className="absolute bg-white h-[236px] left-[414.66px] rounded-[14px] top-[252px] w-[398.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader8 />
      <SlotClone8 />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[488px] relative shrink-0 w-full" data-name="Container">
      <Card4 />
      <Card5 />
      <Card6 />
      <Card7 />
      <Card8 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[532.797px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Container4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[902.594px] relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] h-[902.594px] items-start pb-0 pt-[8px] px-[24px] relative w-full">
          <PrimitiveDiv />
          <Container3 />
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute bg-white h-[1014.59px] left-0 rounded-[10px] top-[208px] w-[1280px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[1014.59px] items-start overflow-clip p-[2px] relative rounded-[inherit] w-[1280px]">
        <PrimitiveButton />
        <Container6 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-slate-800 top-[0.41px] w-[308px]">2024 Annual Updates</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Distribution channels and core services
      </p>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[60px] relative shrink-0 w-[461.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[60px] items-start relative w-[461.859px]">
        <Heading4 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M6 9L12 15L18 9" id="Vector" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Archives1() {
  return (
    <div className="absolute box-border content-stretch flex h-[108px] items-center justify-between left-0 px-[24px] py-0 top-0 w-[1276px]" data-name="Archives">
      <Container8 />
      <Icon19 />
    </div>
  );
}

function PrimitiveButton1() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Primitive.button">
      <Archives1 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-white h-[112px] left-0 rounded-[10px] top-[1254.59px] w-[1280px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[112px] items-start overflow-clip p-[2px] relative rounded-[inherit] w-[1280px]">
        <PrimitiveButton1 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-slate-800 top-[0.41px] w-[337px]">2023 Annual Updates</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Distribution channels and core services
      </p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[60px] relative shrink-0 w-[461.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[60px] items-start relative w-[461.859px]">
        <Heading5 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M6 9L12 15L18 9" id="Vector" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Archives2() {
  return (
    <div className="absolute box-border content-stretch flex h-[108px] items-center justify-between left-0 px-[24px] py-0 top-0 w-[1276px]" data-name="Archives">
      <Container10 />
      <Icon20 />
    </div>
  );
}

function PrimitiveButton2() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Primitive.button">
      <Archives2 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-white h-[112px] left-0 rounded-[10px] top-[1398.59px] w-[1280px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[112px] items-start overflow-clip p-[2px] relative rounded-[inherit] w-[1280px]">
        <PrimitiveButton2 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-slate-800 top-[0.41px] w-[337px]">2022 Annual Updates</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Distribution channels and core services
      </p>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[60px] relative shrink-0 w-[461.859px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[60px] items-start relative w-[461.859px]">
        <Heading6 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M6 9L12 15L18 9" id="Vector" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Archives3() {
  return (
    <div className="absolute box-border content-stretch flex h-[108px] items-center justify-between left-0 px-[24px] py-0 top-0 w-[1276px]" data-name="Archives">
      <Container12 />
      <Icon21 />
    </div>
  );
}

function PrimitiveButton3() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Primitive.button">
      <Archives3 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-white h-[112px] left-0 rounded-[10px] top-[1542.59px] w-[1280px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[112px] items-start overflow-clip p-[2px] relative rounded-[inherit] w-[1280px]">
        <PrimitiveButton3 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Archives4() {
  return (
    <div className="absolute h-[1655px] left-[382px] top-[145px] w-[1280px]" data-name="Archives">
      <Container />
      <Container7 />
      <Container9 />
      <Container11 />
      <Container13 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-[384.3px] not-italic text-[32px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">Looking for Older Archives?</p>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute content-stretch flex h-[21px] items-start left-[270.7px] top-[28px] w-[226.578px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] relative shrink-0 text-[#007161] text-[16px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        strategy@clarkassociates.com
      </p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-[384.39px] text-[#5b5b5c] text-[16px] text-center text-nowrap top-0 translate-x-[-50%] whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>{`If you need access to annual updates from before 2023, please contact the Strategy & Operations team at`}</p>
      <Link />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[100px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading7 />
      <Paragraph5 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[168px] items-start left-[382px] pb-[2px] pt-[34px] px-[256px] rounded-[10px] top-[1861px] w-[1280px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,113,97,0.2)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container14 />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative size-full" data-name="App">
      <Archives4 />
      <Container15 />
    </div>
  );
}