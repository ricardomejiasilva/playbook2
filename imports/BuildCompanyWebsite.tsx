import svgPaths from "./svg-iavjxaax8g";
import { imgGroup } from "./svg-s4kp3";

function Badge() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.2)] h-[22px] left-0 rounded-[8px] top-[2px] w-[106.062px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[106.062px]">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Our Foundation
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[56px] left-0 top-[40px] w-[1280px]" data-name="Heading 1">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[56px] left-0 not-italic text-[56px] text-nowrap text-white top-[-1px] whitespace-pre">Foundational Principles</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[84px] left-0 top-[112px] w-[768px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[20px] text-[rgba(255,255,255,0.9)] top-0 w-[763px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        12 foundational principles organized into three categories that define our culture at Clark Associates. They guide our decisions, shape our interactions, and define who we are as an organization.
      </p>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[196px] relative shrink-0 w-full" data-name="Container">
      <Badge />
      <Heading />
      <Paragraph />
    </div>
  );
}

function Section() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[372px] items-start left-0 pb-0 pt-[128px] px-[382px] top-0 w-[2044px]" data-name="Section">
      <Container />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1fa92f00} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p230c5e00} id="Vector_3" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] left-[608px] rounded-[16px] size-[64px] top-0" data-name="Container">
      <Icon />
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute h-[48px] left-0 top-[80px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[640.05px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">Passion for Excellence</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[128px] relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Heading1 />
    </div>
  );
}

function Text() {
  return (
    <div className="h-[28px] relative shrink-0 w-[5.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[5.547px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          1
        </p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Discipline</p>
    </div>
  );
}

function CompanyValues() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container3 />
      <Heading2 />
    </div>
  );
}

function CompanyValues1() {
  return (
    <div className="h-[104px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[576px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        While business practices continue to evolve, our focus on what drives forward progress does not. We remain passionate about delivering excellence, demonstrating an entrepreneurial spirit, and being committed to always doing the right thing.
      </p>
    </div>
  );
}

function CardContent() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues />
        <CompanyValues1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="[grid-area:1_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10.344px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[10.344px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          2
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text1 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Work Ethic</p>
    </div>
  );
}

function CompanyValues2() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container4 />
      <Heading5 />
    </div>
  );
}

function CompanyValues3() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[569px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        As demonstrated as early as the initial efforts of Glenn and Lloyd Clark, work ethic is an essential component to building products, trust, and systems that continue to thrive for 50+ years.
      </p>
    </div>
  );
}

function CardContent1() {
  return (
    <div className="h-[190px] relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-[190px] items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues2 />
        <CompanyValues3 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10.625px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[10.625px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          3
        </p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text2 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Grit</p>
    </div>
  );
}

function CompanyValues4() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container5 />
      <Heading6 />
    </div>
  );
}

function CompanyValues5() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[573px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`Competition in an unknown space requires comfort with risk and setback, and unwavering faith in the talent of a team. We must remain forward thinking and be ready to 'weather the storm' to stay leaders in the industry.`}</p>
    </div>
  );
}

function CardContent2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues4 />
        <CompanyValues5 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="[grid-area:2_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10.922px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[10.922px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          4
        </p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text3 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Critical Thinking</p>
    </div>
  );
}

function CompanyValues6() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container6 />
      <Heading7 />
    </div>
  );
}

function CompanyValues7() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[568px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`We approach problems analytically, questioning assumptions and seeking evidence-based solutions. We encourage asking 'why' and challenge conventional wisdom to find better ways forward that benefit our customers.`}</p>
    </div>
  );
}

function CardContent3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues6 />
        <CompanyValues7 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent3 />
    </div>
  );
}

function Container7() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[220px_minmax(0px,_1fr)] h-[438px] relative shrink-0 w-full" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[48px] h-[774px] items-start left-0 pb-0 pt-[80px] px-[382px] top-[372px] w-[2044px]" data-name="Section">
      <Container2 />
      <Container7 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p27a3200} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p7001700} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p18f42980} id="Vector_3" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p2ee517c0} id="Vector_4" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] left-[608px] rounded-[16px] size-[64px] top-0" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[48px] left-0 top-[80px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[640.42px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">Do the Right Thing</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[128px] relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Heading8 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[28px] relative shrink-0 w-[11px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[11px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          5
        </p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text4 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Humility</p>
    </div>
  );
}

function CompanyValues8() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container10 />
      <Heading9 />
    </div>
  );
}

function CompanyValues9() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[546px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`We remain grounded and recognize that there's always more to learn from others and our experiences. Great leaders and team members know that humility opens doors to growth, collaboration, and innovation.`}</p>
    </div>
  );
}

function CardContent4() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues8 />
        <CompanyValues9 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="[grid-area:1_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent4 />
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[28px] relative shrink-0 w-[11.328px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[11.328px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          6
        </p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text5 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Extreme Ownership</p>
    </div>
  );
}

function CompanyValues10() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container11 />
      <Heading10 />
    </div>
  );
}

function CompanyValues11() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[573px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`We take full responsibility for our actions and outcomes, refusing to make excuses. When something goes wrong, we own it. When something goes right, we share the credit. That's extreme ownership in action.`}</p>
    </div>
  );
}

function CardContent5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues10 />
        <CompanyValues11 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent5 />
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[28px] relative shrink-0 w-[9.609px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[9.609px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          7
        </p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text6 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Radical Candor</p>
    </div>
  );
}

function CompanyValues12() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container12 />
      <Heading11 />
    </div>
  );
}

function CompanyValues13() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[553px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        We communicate honestly and directly, caring personally while challenging directly. Feedback is a gift—we deliver it with care and receive it with openness, fostering a culture of trust and continuous growth.
      </p>
    </div>
  );
}

function CardContent6() {
  return (
    <div className="h-[190px] relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-[190px] items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues12 />
        <CompanyValues13 />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="[grid-area:2_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent6 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[28px] relative shrink-0 w-[10.969px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[10.969px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          8
        </p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text7 />
    </div>
  );
}

function Heading12() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">{`Stewardship & Giving Back`}</p>
    </div>
  );
}

function CompanyValues14() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container13 />
      <Heading12 />
    </div>
  );
}

function CompanyValues15() {
  return (
    <div className="h-[104px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[553px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        We recognize our responsibility to our community and commit to making a positive impact. Success is measured not just by what we achieve, but by how we contribute to the greater good and support the communities we serve.
      </p>
    </div>
  );
}

function CardContent7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues14 />
        <CompanyValues15 />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[194px_minmax(0px,_1fr)] h-[438px] relative shrink-0 w-full" data-name="Container">
      <Card4 />
      <Card5 />
      <Card6 />
      <Card7 />
    </div>
  );
}

function Section2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] h-[614px] items-start left-[382px] top-[1226px] w-[1280px]" data-name="Section">
      <Container9 />
      <Container14 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[16px] size-[32px] top-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p18cb7e80} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p26c56780} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] left-[608px] rounded-[16px] size-[64px] top-0" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Heading13() {
  return (
    <div className="absolute h-[48px] left-0 top-[80px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[639.58px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">Entrepreneurial Spirit</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[128px] relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Heading13 />
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[28px] relative shrink-0 w-[11.328px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[11.328px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          9
        </p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text8 />
    </div>
  );
}

function Heading14() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Frugality</p>
    </div>
  );
}

function CompanyValues16() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container17 />
      <Heading14 />
    </div>
  );
}

function CompanyValues17() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[576px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`We are resourceful and efficient, maximizing value and minimizing waste. Frugality isn't about being cheap—it's about being smart with resources so we can invest in what truly matters to our customers and team.`}</p>
    </div>
  );
}

function CardContent8() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues16 />
        <CompanyValues17 />
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="[grid-area:1_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent8 />
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[28px] relative shrink-0 w-[17.922px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[17.922px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          10
        </p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text9 />
    </div>
  );
}

function Heading15() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Calculated Risk</p>
    </div>
  );
}

function CompanyValues18() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container18 />
      <Heading15 />
    </div>
  );
}

function CompanyValues19() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[570px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        We think like owners and embrace strategic risks based on data and analysis. Innovation requires risk—we take measured chances, learn quickly from both successes and failures, and adapt based on results.
      </p>
    </div>
  );
}

function CardContent9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues18 />
        <CompanyValues19 />
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent9 />
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[28px] relative shrink-0 w-[11.094px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[11.094px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          11
        </p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text10 />
    </div>
  );
}

function Heading16() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">{`Adaptability & Innovation`}</p>
    </div>
  );
}

function CompanyValues20() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container19 />
      <Heading16 />
    </div>
  );
}

function CompanyValues21() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[563px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`We embrace change and continuously evolve to meet new challenges and opportunities. The market changes, customers evolve, and we adapt. Innovation isn't optional—it's essential to our continued success and growth.`}</p>
    </div>
  );
}

function CardContent10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues20 />
        <CompanyValues21 />
      </div>
    </div>
  );
}

function Card10() {
  return (
    <div className="[grid-area:2_/_1] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent10 />
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[28px] relative shrink-0 w-[15.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[15.891px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#007161] text-[18px] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          12
        </p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] box-border content-stretch flex items-center justify-center left-0 pl-0 pr-[0.016px] py-0 rounded-[14px] size-[48px] top-0" data-name="Container">
      <Text11 />
    </div>
  );
}

function Heading17() {
  return (
    <div className="absolute h-[32px] left-[64px] top-[4px] w-[512px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Competition</p>
    </div>
  );
}

function CompanyValues22() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="CompanyValues">
      <Container20 />
      <Heading17 />
    </div>
  );
}

function CompanyValues23() {
  return (
    <div className="h-[78px] relative shrink-0 w-full" data-name="CompanyValues">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[556px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        We channel competitive energy constructively, pushing ourselves and each other to improve. Healthy competition brings out our best—we compete externally to win and internally to grow stronger together.
      </p>
    </div>
  );
}

function CardContent11() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[624px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] h-full items-start pb-0 pt-[24px] px-[24px] relative w-[624px]">
        <CompanyValues22 />
        <CompanyValues23 />
      </div>
    </div>
  );
}

function Card11() {
  return (
    <div className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col items-start p-[2px] relative rounded-[14px] shrink-0" data-name="Card">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <CardContent11 />
    </div>
  );
}

function Container21() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(2,_minmax(0px,_1fr))] h-[412px] relative shrink-0 w-full" data-name="Container">
      <Card8 />
      <Card9 />
      <Card10 />
      <Card11 />
    </div>
  );
}

function Section3() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[48px] h-[748px] items-start left-0 pb-0 pt-[80px] px-[382px] top-[1920px] w-[2044px]" data-name="Section">
      <Container16 />
      <Container21 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-0 w-[1280px]" data-name="Heading 5">
      <p className="basis-0 font-['DM_Sans:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#007161] text-[14px] tracking-[0.98px] uppercase" style={{ fontVariationSettings: "'opsz' 14" }}>
        Leadership Excellence
      </p>
    </div>
  );
}

function Heading18() {
  return (
    <div className="absolute h-[48px] left-0 top-[34px] w-[1280px]" data-name="Heading 2">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-slate-800 top-0 whitespace-pre">Essential Leadership Traits</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[84px] left-0 top-[98px] w-[768px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#5b5b5c] text-[18px] top-0 w-[754px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Hungry, Humble, and People Smart—these three traits are particularly important for people leaders at Clark Associates, embodying the qualities that drive effective leadership and team success.
      </p>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[182px] relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Heading18 />
      <Paragraph1 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1fa92f00} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p230c5e00} id="Vector_3" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-[34px] rounded-[14px] size-[64px] top-[34px]" data-name="Container">
      <Icon3 />
    </div>
  );
}

function Heading19() {
  return (
    <div className="absolute h-[32px] left-[34px] top-[114px] w-[337.328px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Hungry</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[96px] left-[34px] top-[158px] w-[337.328px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[337px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Leaders are self-motivated and driven, always seeking to do more and achieve greater results. They have an insatiable desire to learn, grow, and make an impact.
      </p>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bg-white h-[312px] left-0 rounded-[10px] top-0 w-[405.328px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container23 />
      <Heading19 />
      <Paragraph2 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p27a3200} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3c1b880} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p16bbf900} id="Vector_3" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p2ee517c0} id="Vector_4" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-[34px] rounded-[14px] size-[64px] top-[34px]" data-name="Container">
      <Icon4 />
    </div>
  );
}

function Heading20() {
  return (
    <div className="absolute h-[32px] left-[34px] top-[114px] w-[337.328px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Humble</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[96px] left-[34px] top-[158px] w-[337.328px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[332px]" style={{ fontVariationSettings: "'opsz' 9" }}>{`Leaders lack excessive ego, sharing credit freely and defining success collectively. They prioritize the team's achievements over personal recognition.`}</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute bg-white h-[312px] left-[437.33px] rounded-[10px] top-0 w-[405.328px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container25 />
      <Heading20 />
      <Paragraph3 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p18cb7e80} id="Vector" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p26c56780} id="Vector_2" stroke="var(--stroke-0, #007161)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute bg-[rgba(0,113,97,0.1)] content-stretch flex items-center justify-center left-[34px] rounded-[14px] size-[64px] top-[34px]" data-name="Container">
      <Icon5 />
    </div>
  );
}

function Heading21() {
  return (
    <div className="absolute h-[32px] left-[34px] top-[114px] w-[337.344px]" data-name="Heading 3">
      <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">Smart</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[120px] left-[34px] top-[158px] w-[337.344px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[328px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Leaders demonstrate emotional intelligence, understanding people and navigating interpersonal dynamics effectively. They know how to connect with others and build strong relationships.
      </p>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute bg-white h-[312px] left-[874.66px] rounded-[10px] top-0 w-[405.344px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container27 />
      <Heading21 />
      <Paragraph4 />
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[312px] relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Container26 />
      <Container28 />
    </div>
  );
}

function Section4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] h-[542px] items-start left-[382px] top-[2748px] w-[1280px]" data-name="Section">
      <Container22 />
      <Container29 />
    </div>
  );
}

function CompanyValues24() {
  return (
    <div className="bg-white h-[3370px] relative shrink-0 w-full" data-name="CompanyValues">
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute bottom-[0.3%] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0px] mask-size-[81.909px_39.877px] right-[0.26%] top-[0.01%]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 40">
        <g id="Group">
          <path d={svgPaths.p26214600} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1dc4d400} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3f6a3a70} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.pe717000} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p1ea1e400} fill="var(--fill-0, white)" id="Vector_5" />
          <g id="Group_2">
            <path d={svgPaths.p2bc01a80} fill="var(--fill-0, white)" id="Vector_6" />
            <path d={svgPaths.p1c6b81f0} fill="var(--fill-0, white)" id="Vector_7" />
            <path d={svgPaths.pf940180} fill="var(--fill-0, white)" id="Vector_8" />
            <path d={svgPaths.p326fd400} fill="var(--fill-0, white)" id="Vector_9" />
            <path d={svgPaths.pb741ff0} fill="var(--fill-0, white)" id="Vector_10" />
            <path d={svgPaths.p2d923500} fill="var(--fill-0, white)" id="Vector_11" />
            <path d={svgPaths.p18eebf00} fill="var(--fill-0, white)" id="Vector_12" />
            <path d={svgPaths.p3ae13800} fill="var(--fill-0, white)" id="Vector_13" />
            <path d={svgPaths.p3f8d1600} fill="var(--fill-0, white)" id="Vector_14" />
            <path d={svgPaths.p386c7570} fill="var(--fill-0, white)" id="Vector_15" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function ClarkLogo() {
  return (
    <div className="h-[40px] relative shrink-0 w-[82.125px]" data-name="ClarkLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40px] overflow-clip relative rounded-[inherit] w-[82.125px]">
        <ClipPathGroup />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="content-stretch flex h-[21px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.4px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Playbook
      </p>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[24px] relative shrink-0 w-[77.078px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0px_0px_0px_1px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[24px] items-start pb-0 pl-[13px] pr-0 pt-px relative w-[77.078px]">
        <Text12 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-0 top-0 w-[624px]" data-name="Container">
      <ClarkLogo />
      <Container30 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[72px] left-0 top-[56px] w-[448px]" data-name="Paragraph">
      <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-[rgba(255,255,255,0.7)] top-0 w-[432px]" style={{ fontVariationSettings: "'opsz' 9" }}>
        Guided by our core values and strategic framework, we deliver exceptional service and solutions to our customers every day at Clark Associates.
      </p>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute h-[148.797px] left-0 top-0 w-[624px]" data-name="Container">
      <Container31 />
      <Paragraph5 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[28.797px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[24px] text-nowrap text-white top-[-1px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Quick Links
      </p>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[60.078px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Overview
      </p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[77.281px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Core Values
      </p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link1 />
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[55.016px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Strategy
      </p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link2 />
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[61.766px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Initiatives
      </p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link3 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[104px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[148.797px] items-start left-[656px] top-0 w-[296px]" data-name="Container">
      <Heading3 />
      <List />
    </div>
  );
}

function Heading22() {
  return (
    <div className="h-[28.797px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[24px] text-nowrap text-white top-[-1px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Resources
      </p>
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[59.875px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Channels
      </p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link4 />
    </div>
  );
}

function Link5() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[89.922px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Core Services
      </p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link5 />
    </div>
  );
}

function Link6() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[72.719px]" data-name="Link">
      <p className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
        Team Wikis
      </p>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <Link6 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[76px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem4 />
      <ListItem5 />
      <ListItem6 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[148.797px] items-start left-[984px] top-0 w-[296px]" data-name="Container">
      <Heading22 />
      <List1 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[148.797px] relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
      <Container34 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[326.594px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[326.594px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-[rgba(255,255,255,0.7)] top-0 w-[327px]" style={{ fontVariationSettings: "'opsz' 9" }}>
          © 2025 Clark Associates. All rights reserved.
        </p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="h-[20px] relative shrink-0 w-[89.109px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[89.109px]">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          Privacy Policy
        </p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
        <p className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap top-0 whitespace-pre" style={{ fontVariationSettings: "'opsz' 9" }}>
          Terms of Service
        </p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[20px] relative shrink-0 w-[220.797px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[24px] h-[20px] items-start relative w-[220.797px]">
        <Link7 />
        <Link8 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="box-border content-stretch flex h-[57px] items-center justify-between pb-0 pt-px px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1px_0px_0px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none" />
      <Paragraph6 />
      <Container36 />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#0a1628] h-[333.797px] relative shrink-0 w-full" data-name="Footer">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[32px] h-[333.797px] items-start pb-0 pt-[48px] px-[382px] relative w-full">
          <Container35 />
          <Container37 />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[3768.8px] items-start left-0 pb-0 pt-[65px] px-0 top-0 w-[2044px]" data-name="App">
      <CompanyValues24 />
      <Footer />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[7.45%_0.26%_80.22%_48.98%]" data-name="Group">
      <div className="absolute inset-[7.72%_45.34%_80.44%_48.98%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-40.225px_-3.086px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.p33ba5600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.69%_40.25%_80.22%_55.11%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-45.261px_-3.072px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 5">
          <path d={svgPaths.p34913e00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.69%_35.7%_80.22%_59.66%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-48.997px_-3.072px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 5">
          <path d={svgPaths.pb0c3a00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.71%_29.64%_80.22%_64.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-53.028px_-3.082px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.pe888ef0} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.71%_23.41%_80.22%_70.93%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-58.254px_-3.082px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.p2221b500} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.93%_20.1%_80.45%_75.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-62.186px_-3.171px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 5">
          <path d={svgPaths.p127cca00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.72%_15.76%_80.44%_78.56%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-64.519px_-3.086px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.p19f4b500} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.45%_9.22%_80.44%_85.11%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-69.895px_-2.977px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.p4efcb00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.93%_4.52%_80.45%_89.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-73.504px_-3.171px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
          <path d={svgPaths.pc44ba80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[7.69%_0.26%_80.22%_95.1%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-78.104px_-3.072px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 5">
          <path d={svgPaths.p14673400} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]" data-name="Group">
      <div className="absolute bottom-[0.3%] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px] mask-size-[81.909px_39.877px] right-[11.31%] top-[0.01%]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 73 40">
          <path d={svgPaths.p26214600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[25.97%_66.18%_32.1%_15.81%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-12.982px_-10.384px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17">
          <path d={svgPaths.p1a6af300} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[25.16%_46.7%_32.09%_32.75%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-26.898px_-10.059px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 18">
          <path d={svgPaths.p3e833a80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[25.97%_25.64%_32.03%_53.52%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-43.952px_-10.384px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 17">
          <path d={svgPaths.p14bf11c0} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[25.98%_0.27%_32.06%_73.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-60.222px_-10.39px] mask-size-[81.909px_39.877px]" data-name="Vector" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 17">
          <path d={svgPaths.p1a31e500} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <Group1 />
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]" data-name="Clip path group">
      <Group2 />
    </div>
  );
}

function ClarkLogo1() {
  return (
    <div className="basis-0 grow h-[40px] min-h-px min-w-px relative shrink-0" data-name="ClarkLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40px] overflow-clip relative rounded-[inherit] w-full">
        <ClipPathGroup1 />
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="content-stretch flex h-[21px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.4px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
        Playbook
      </p>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[24px] relative shrink-0 w-[81.875px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0px_0px_0px_1px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[24px] items-start pb-0 pl-[13px] pr-0 pt-px relative w-[81.875px]">
        <Text13 />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[40px] relative shrink-0 w-[176px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] h-[40px] items-center relative w-[176px]">
        <ClarkLogo1 />
        <Container38 />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-[98.266px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[98.266px]">
        <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Company
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-[96.063px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[96.063px]">
        <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Channels
        </p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="basis-0 grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-full">
        <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Core Initiatives
        </p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-[190px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[190px]">
        <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Department Forecasts
        </p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[36px] relative rounded-[8px] shrink-0 w-[91.969px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[91.969px]">
        <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Archives
        </p>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="h-[36px] relative shrink-0 w-[631px]" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[36px] items-center relative w-[631px]">
        <Button1 />
        <Button2 />
        <Button3 />
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex h-[64px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Button />
      <Navigation />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[rgba(10,22,40,0.9)] box-border content-stretch flex flex-col h-[65px] items-start left-0 pb-px pt-0 px-[382px] top-0 w-[2044px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none" />
      <Container39 />
    </div>
  );
}

export default function BuildCompanyWebsite() {
  return (
    <div className="bg-white relative size-full" data-name="Build Company Website">
      <App />
      <Header />
    </div>
  );
}