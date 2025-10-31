import svgPaths from "./svg-l8kehqissr";

function Badge() {
  return (
    <div className="absolute bg-[#007161] h-[22px] left-0 rounded-[8px] top-[2px] w-[110.172px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[110.172px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Knowledge Base
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[48px] left-0 top-[40px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-slate-800 top-0 whitespace-pre">Department Forecasts</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[56px] left-0 top-[104px] w-[768px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#5b5b5c] text-[20px] top-0 w-[762px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Centralized knowledge repositories for each department, providing easy access to documentation, best practices, and team-specific resources.
      </p>
    </div>
  );
}

function Input() {
  return (
    <div className="absolute bg-slate-50 h-[36px] left-0 rounded-[8px] top-0 w-[448px]" data-name="Input">
      <div className="box-border content-stretch flex h-[36px] items-center overflow-clip pl-[40px] pr-[12px] py-[4px] relative rounded-[inherit] w-[448px]">
        <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#5b5b5c] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          Search departments...
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M14 14L11.1067 11.1067" id="Vector" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p107a080} id="Vector_2" stroke="var(--stroke-0, #5B5B5C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[36px] left-0 top-[192px] w-[448px]" data-name="Container">
      <Input />
      <Icon />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[228px] relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Heading />
      <Paragraph />
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Operations</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p2a7b8580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.pfbaeef0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M6 13H18" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M6 17H18" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview() {
  return (
    <div className="absolute bg-[#2b7fff] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon1 />
    </div>
  );
}

function CardTitle() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`Supply Chain & Distribution`}</p>
    </div>
  );
}

function CardDescription() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[274px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Logistics, warehousing, and inventory management resources
      </p>
    </div>
  );
}

function CardHeader() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview />
      <CardTitle />
      <CardDescription />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview1() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader />
      <DepartmentsOverview1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p67fd620} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15 18H9" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2beec100} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p13934880} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p1ff3c700} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview2() {
  return (
    <div className="absolute bg-[#00b8db] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon2 />
    </div>
  );
}

function CardTitle1() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Inbound Logistics
      </p>
    </div>
  );
}

function CardDescription1() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[344px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Receiving processes, vendor coordination, and quality inspection
      </p>
    </div>
  );
}

function CardHeader1() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview2 />
      <CardTitle1 />
      <CardDescription1 />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text1 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-0 w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader1 />
      <DepartmentsOverview3 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p67fd620} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15 18H9" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2beec100} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p13934880} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p1ff3c700} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview4() {
  return (
    <div className="absolute bg-[#00a6f4] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon3 />
    </div>
  );
}

function CardTitle2() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Outbound Logistics
      </p>
    </div>
  );
}

function CardDescription2() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Transportation, routing, and delivery protocols
      </p>
    </div>
  );
}

function CardHeader2() {
  return (
    <div className="absolute h-[148px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview4 />
      <CardTitle2 />
      <CardDescription2 />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview5() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[174px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text2 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute bg-white h-[244px] left-[869.33px] rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader2 />
      <DepartmentsOverview5 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p2a12b200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview6() {
  return (
    <div className="absolute bg-[#ff6900] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon4 />
    </div>
  );
}

function CardTitle3() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`Ops & Ops Support Services`}</p>
    </div>
  );
}

function CardDescription3() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[315px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Operational procedures and support team resources
      </p>
    </div>
  );
}

function CardHeader3() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview6 />
      <CardTitle3 />
      <CardDescription3 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview7() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text3 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-[268px] w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader3 />
      <DepartmentsOverview7 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M16 7H22V13" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p13253c0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview8() {
  return (
    <div className="absolute bg-[#00bc7d] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon5 />
    </div>
  );
}

function CardTitle4() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Order Optimization
      </p>
    </div>
  );
}

function CardDescription4() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[335px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Order processing workflows and optimization strategies
      </p>
    </div>
  );
}

function CardHeader4() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview8 />
      <CardTitle4 />
      <CardDescription4 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview9() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text4 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-[268px] w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader4 />
      <DepartmentsOverview9 />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[512px] relative shrink-0 w-full" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
      <Card4 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[568px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Container2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[32px] left-0 top-0 w-[1280px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Product</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3bfee9c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 22V12" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M3.29 7L12 12L20.71 7" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M7.5 4.27L16.5 9.42" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview10() {
  return (
    <div className="absolute bg-[#ad46ff] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon6 />
    </div>
  );
}

function CardTitle5() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`Product Catalog & Marketing`}</p>
    </div>
  );
}

function CardDescription5() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[341px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Merchandising guides, content standards, and marketing materials
      </p>
    </div>
  );
}

function CardHeader5() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview10 />
      <CardTitle5 />
      <CardDescription5 />
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview11() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text5 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-[56px] w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader5 />
      <DepartmentsOverview11 />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Card5 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Technology</p>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M12 20V22" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 2V4" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M17 20V22" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M17 2V4" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M2 12H4" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M2 17H4" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M2 7H4" id="Vector_7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M20 12H22" id="Vector_8" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M20 17H22" id="Vector_9" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M20 7H22" id="Vector_10" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M7 20V22" id="Vector_11" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M7 2V4" id="Vector_12" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.pc216af0} id="Vector_13" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p10ba7d80} id="Vector_14" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview12() {
  return (
    <div className="absolute bg-[#615fff] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon7 />
    </div>
  );
}

function CardTitle6() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Information Technology
      </p>
    </div>
  );
}

function CardDescription6() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[294px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Development standards, IT policies, and technical documentation
      </p>
    </div>
  );
}

function CardHeader6() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview12 />
      <CardTitle6 />
      <CardDescription6 />
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview13() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text6 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader6 />
      <DepartmentsOverview13 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M16 18L22 12L16 6" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M8 6L2 12L8 18" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview14() {
  return (
    <div className="absolute bg-[#8e51ff] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon8 />
    </div>
  );
}

function CardTitle7() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Development
      </p>
    </div>
  );
}

function CardDescription7() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[351px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Engineering documentation, APIs, and technical specifications
      </p>
    </div>
  );
}

function CardHeader7() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview14 />
      <CardTitle7 />
      <CardDescription7 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview15() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text7 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-0 w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader7 />
      <DepartmentsOverview15 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[244px] relative shrink-0 w-full" data-name="Container">
      <Card6 />
      <Card7 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[300px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Container5 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Corporate</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.pd5bb600} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M8 6H16" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M16 14V18" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M16 10H16.01" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 10H12.01" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M8 10H8.01" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 14H12.01" id="Vector_7" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M8 14H8.01" id="Vector_8" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 18H12.01" id="Vector_9" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M8 18H8.01" id="Vector_10" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview16() {
  return (
    <div className="absolute bg-[#00c950] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon9 />
    </div>
  );
}

function CardTitle8() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Business Services
      </p>
    </div>
  );
}

function CardDescription8() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[258px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Finance, legal, risk, and compliance documentation
      </p>
    </div>
  );
}

function CardHeader8() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview16 />
      <CardTitle8 />
      <CardDescription8 />
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview17() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text8 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader8 />
      <DepartmentsOverview17 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3f86cd40} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview18() {
  return (
    <div className="absolute bg-[#ff2056] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon10 />
    </div>
  );
}

function CardTitle9() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Charitable Foundation
      </p>
    </div>
  );
}

function CardDescription9() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[338px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Community engagement programs and giving initiatives
      </p>
    </div>
  );
}

function CardHeader9() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview18 />
      <CardTitle9 />
      <CardDescription9 />
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview19() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text9 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-0 w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader9 />
      <DepartmentsOverview19 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[244px] relative shrink-0 w-full" data-name="Container">
      <Card8 />
      <Card9 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[300px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Container7 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Creative</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p91a73b0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2476dfc0} fill="var(--fill-0, white)" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.pf6f2500} fill="var(--fill-0, white)" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p7aea480} fill="var(--fill-0, white)" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2f047a30} fill="var(--fill-0, white)" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview20() {
  return (
    <div className="absolute bg-[#f6339a] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon11 />
    </div>
  );
}

function CardTitle10() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>{`Design & Media`}</p>
    </div>
  );
}

function CardDescription10() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[343px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Brand guidelines, design systems, and creative resources
      </p>
    </div>
  );
}

function CardHeader10() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview20 />
      <CardTitle10 />
      <CardDescription10 />
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview21() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text10 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card10() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader10 />
      <DepartmentsOverview21 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p887f620} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p17a13100} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p4ce5d00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview22() {
  return (
    <div className="absolute bg-[#7ccf00] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon12 />
    </div>
  );
}

function CardTitle11() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Content
      </p>
    </div>
  );
}

function CardDescription11() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[336px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Content creation guidelines, style guides, and best practices
      </p>
    </div>
  );
}

function CardHeader11() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview22 />
      <CardTitle11 />
      <CardDescription11 />
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview23() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text11 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card11() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-0 w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader11 />
      <DepartmentsOverview23 />
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[244px] relative shrink-0 w-full" data-name="Container">
      <Card10 />
      <Card11 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[300px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading5 />
      <Container9 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Service</p>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3f3d8e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview24() {
  return (
    <div className="absolute bg-[#fe9a00] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon13 />
    </div>
  );
}

function CardTitle12() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Ready Kitchen Warranty
      </p>
    </div>
  );
}

function CardDescription12() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[301px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Warranty policies, claims processes, and support documentation
      </p>
    </div>
  );
}

function CardHeader12() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview24 />
      <CardTitle12 />
      <CardDescription12 />
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview25() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text12 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card12() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-0 w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader12 />
      <DepartmentsOverview25 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p2edd0f00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview26() {
  return (
    <div className="absolute bg-[#00bba7] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon14 />
    </div>
  );
}

function CardTitle13() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.672px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Customer Solutions
      </p>
    </div>
  );
}

function CardDescription13() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.672px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[301px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Customer service protocols and support resources
      </p>
    </div>
  );
}

function CardHeader13() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.672px]" data-name="CardHeader">
      <DepartmentsOverview26 />
      <CardTitle13 />
      <CardDescription13 />
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview27() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text13 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card13() {
  return (
    <div className="absolute bg-white h-[244px] left-[434.66px] rounded-[14px] top-0 w-[410.672px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader13 />
      <DepartmentsOverview27 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[244px] relative shrink-0 w-full" data-name="Container">
      <Card12 />
      <Card13 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[300px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading6 />
      <Container11 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[32px] left-0 top-0 w-[1280px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Marketing</p>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M21 21L16.66 16.66" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p19568f00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function DepartmentsOverview28() {
  return (
    <div className="absolute bg-[#e12afb] content-stretch flex items-center justify-center left-[24px] rounded-[10px] size-[48px] top-[24px]" data-name="DepartmentsOverview">
      <Icon15 />
    </div>
  );
}

function CardTitle14() {
  return (
    <div className="absolute h-[24px] left-[24px] top-[94px] w-[358.656px]" data-name="CardTitle">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[24px] text-nowrap text-slate-800 top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Search Engine Marketing
      </p>
    </div>
  );
}

function CardDescription14() {
  return (
    <div className="absolute h-[48px] left-[24px] top-[124px] w-[358.656px]" data-name="CardDescription">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[304px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        SEM strategies, campaign guidelines, and analytics
      </p>
    </div>
  );
}

function CardHeader14() {
  return (
    <div className="absolute h-[172px] left-[2px] top-[2px] w-[406.656px]" data-name="CardHeader">
      <DepartmentsOverview28 />
      <CardTitle14 />
      <CardDescription14 />
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[20px] relative shrink-0 w-[91px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[91px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#2e5794] text-[14px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          View Forecast
        </p>
      </div>
    </div>
  );
}

function DepartmentsOverview29() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[26px] top-[198px] w-[358.656px]" data-name="DepartmentsOverview">
      <Text14 />
      <div className="relative shrink-0 size-[16px]" data-name="Icon / ExternalLink">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border overflow-clip relative rounded-[inherit] size-[16px]">
          <div className="absolute inset-[12.5%]" data-name="Icon (Stroke)">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p9892c80} fill="var(--fill-0, #5B5B5C)" fillRule="evenodd" id="Icon (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card14() {
  return (
    <div className="absolute bg-white h-[244px] left-0 rounded-[14px] top-[56px] w-[410.656px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardHeader14 />
      <DepartmentsOverview29 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" data-name="Container">
      <Heading7 />
      <Card14 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] h-[2656px] items-start relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container4 />
      <Container6 />
      <Container8 />
      <Container10 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-[336.33px] not-italic text-[32px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">Need to Add or Update Documentation?</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-[336px] text-[#5b5b5c] text-[16px] text-center top-0 translate-x-[-50%] w-[659px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`Each department's knowledge base is maintained by its respective team. If you need to add new documentation or update existing content, please reach out to the team lead or submit a documentation request.`}</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[166px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading8 />
      <Paragraph1 />
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-white h-[200px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,113,97,0.2)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[200px] items-start pb-[2px] pt-[34px] px-[304px] relative w-full">
          <Container15 />
        </div>
      </div>
    </div>
  );
}

export default function DepartmentsOverview30() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative size-full" data-name="DepartmentsOverview">
      <Container1 />
      <Container14 />
      <Container16 />
    </div>
  );
}