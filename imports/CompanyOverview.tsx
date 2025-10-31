import svgPaths from "./svg-oe020zn4p1";

function Text() {
  return (
    <div className="absolute content-stretch flex h-[131px] items-start left-0 top-[92.59px] w-[394.188px]" data-name="Text">
      <p className="font-['DM_Serif_Display:Regular',sans-serif] leading-[105.6px] not-italic relative shrink-0 text-[#007161] text-[96px] text-nowrap whitespace-pre">Playbook</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[211.188px] left-0 top-0 w-[733.328px]" data-name="Heading 1">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[105.6px] left-0 not-italic text-[96px] text-nowrap text-slate-800 top-px whitespace-pre">Clark</p>
      <Text />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[156px] left-0 top-[243.19px] w-[576px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[39px] left-0 text-[#5b5b5c] text-[24px] top-0 w-[566px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        This playbook is your guide to understanding our strategic framework, core values, and how we work together to deliver exceptional value to our customers.
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[168.97px] size-[16px] top-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#007161] h-[40px] left-0 rounded-[8px] top-0 w-[200.969px]" data-name="Button">
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[14px] text-nowrap text-white top-[10px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        View 2026 Initiatives
      </p>
      <Icon />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[40px] items-center justify-center left-[216.97px] px-[25px] py-px rounded-[8px] top-0 w-[174.031px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Explore Our Values
      </p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[40px] left-0 top-[431.19px] w-[733.328px]" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[519.188px] left-0 top-[40.41px] w-[733.328px]" data-name="Container">
      <Heading />
      <Paragraph />
      <Container />
    </div>
  );
}

function Container2() {
  return <div className="absolute bg-[rgba(0,113,97,0.2)] blur-3xl filter left-[360.95px] rounded-[3.35544e+07px] size-[128px] top-[352px]" data-name="Container" />;
}

function Container3() {
  return <div className="absolute bg-[rgba(94,238,160,0.3)] blur-2xl filter left-[154.39px] rounded-[3.35544e+07px] size-[96px] top-[240px]" data-name="Container" />;
}

function ImageRestaurantKitchenEquipment() {
  return <div className="bg-[#c4c4c4] h-[322px] shrink-0 w-full" data-name="Image (Restaurant kitchen equipment)" />;
}

function Container4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[330px] left-[154.41px] rounded-[16px] top-0 w-[360.266px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[330px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[360.266px]">
        <ImageRestaurantKitchenEquipment />
      </div>
      <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function ImageBusinessTeamwork() {
  return <div className="bg-[#c4c4c4] h-[262px] shrink-0 w-full" data-name="Image (Business teamwork)" />;
}

function Container5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[270px] left-0 rounded-[16px] top-[330px] w-[308.797px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[270px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[308.797px]">
        <ImageBusinessTeamwork />
      </div>
      <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function ImageCommercialFoodservice() {
  return <div className="bg-[#c4c4c4] h-[160px] shrink-0 w-full" data-name="Image (Commercial foodservice)" />;
}

function Container6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[168px] left-[25.72px] rounded-[16px] top-[60px] w-[180.125px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col h-[168px] items-start overflow-clip p-[4px] relative rounded-[inherit] w-[180.125px]">
        <ImageCommercialFoodservice />
      </div>
      <div aria-hidden="true" className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[600px] left-[765.33px] top-0 w-[514.672px]" data-name="Container">
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[600px] relative shrink-0 w-[1280px]" data-name="Container">
      <Container1 />
      <Container7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-center justify-center left-[381.7px] top-[172px]" data-name="Container">
      <Container8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative shrink-0" data-name="Container">
      <Container9 />
    </div>
  );
}

export default function CompanyOverview() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[10px] items-center justify-center relative size-full" data-name="CompanyOverview">
      <Container10 />
    </div>
  );
}