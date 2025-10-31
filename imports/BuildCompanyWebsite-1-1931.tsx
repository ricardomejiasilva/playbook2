import svgPaths from './svg-qrds0ro989';
// Figma asset imports removed - not compatible with webpack
// import img from "figma:asset/6cd48e743fd096ce58ef646c4610bd1486c1c800.png";
// import img1 from "figma:asset/15e4ae66a651028eea238eb9ddfb91ddc64db631.png";
import { imgGroup } from './svg-szf80';

function Heading1() {
    return (
        <div
            className="absolute h-[48px] left-0 top-0 w-[1280px]"
            data-name="Heading 2"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[640.41px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">
                Our Four Channels
            </p>
        </div>
    );
}

function Paragraph() {
    return (
        <div
            className="absolute h-[56px] left-[304px] top-[64px] w-[672px]"
            data-name="Paragraph"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-[336.03px] text-[#5b5b5c] text-[18px] text-center top-0 translate-x-[-50%] w-[630px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Each channel is uniquely positioned to serve specific market
                segments with tailored solutions and exceptional service.
            </p>
        </div>
    );
}

function Container() {
    return (
        <div
            className="h-[120px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Heading1 />
            <Paragraph />
        </div>
    );
}

function Logos() {
    return (
        <div
            className="h-[49.255px] relative shrink-0 w-[49.253px]"
            data-name="Logos"
        >
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 50 50"
            >
                <g id="Logos">
                    <path
                        d={svgPaths.p31bd3b80}
                        fill="var(--fill-0, #0EAB93)"
                    />
                    <path
                        d={svgPaths.p10f89780}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </g>
            </svg>
        </div>
    );
}

function Badge() {
    return (
        <div
            className="bg-[#2b4c55] h-[22px] relative rounded-[8px] shrink-0 w-[157.328px]"
            data-name="Badge"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[157.328px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    B2B Enterprise Solutions
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function ChannelsOverview() {
    return (
        <div
            className="absolute content-stretch flex h-[48px] items-start justify-between left-[24px] top-[24px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Logos />
            <Badge />
        </div>
    );
}

function ChannelsOverview1() {
    return (
        <div
            className="absolute h-[24px] left-[24px] top-[128px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Partnerships at Scale
            </p>
        </div>
    );
}

function ChannelsOverview2() {
    return (
        <div
            className="absolute h-[52px] left-[24px] top-[168px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[572px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Enterprise-level partnerships serving large-scale commercial
                operations with strategic account management and volume
                solutions.
            </p>
        </div>
    );
}

function Icon() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p32887f80}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3b6ee540}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p188b8380}
                        id="Vector_3"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3694d280}
                        id="Vector_4"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[90.531px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Customer Base:
            </p>
        </div>
    );
}

function Text1() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[90.53px] top-px w-[237.172px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                National chains, multi-unit operators
            </p>
        </div>
    );
}

function Container1() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[327.703px]"
            data-name="Container"
        >
            <Text />
            <Text1 />
        </div>
    );
}

function Container2() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon />
            <Container1 />
        </div>
    );
}

function Icon1() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p3155f180}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.pea6a680}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text2() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[83.078px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Key Strengths:
            </p>
        </div>
    );
}

function Text3() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[83.08px] top-px w-[464.828px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Strategic partnerships, volume pricing, dedicated account
                management
            </p>
        </div>
    );
}

function Container3() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[547.906px]"
            data-name="Container"
        >
            <Text2 />
            <Text3 />
        </div>
    );
}

function Container4() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon1 />
            <Container3 />
        </div>
    );
}

function ChannelsOverview3() {
    return (
        <div
            className="absolute box-border content-stretch flex flex-col gap-[12px] h-[77px] items-start left-[24px] pb-px pt-0 px-0 top-[244px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container2 />
            <Container4 />
        </div>
    );
}

function Text4() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[72.547px]"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[72.547px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#007161] text-[14px] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Learn More
                </p>
            </div>
        </div>
    );
}

function Icon2() {
    return (
        <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d="M6 12L10 8L6 4"
                        id="Vector"
                        stroke="var(--stroke-0, #007161)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function ChannelsOverview4() {
    return (
        <div
            className="absolute content-stretch flex h-[20px] items-center left-[24px] top-[345px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Text4 />
            <Icon2 />
        </div>
    );
}

function ChannelsOverview5() {
    return (
        <div
            className="absolute h-[32px] left-[24px] top-[88px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                Clark National Accounts
            </p>
        </div>
    );
}

function CardContent() {
    return (
        <div
            className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[626px]"
            data-name="CardContent"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[626px]">
                <ChannelsOverview />
                <ChannelsOverview1 />
                <ChannelsOverview2 />
                <ChannelsOverview3 />
                <ChannelsOverview4 />
                <ChannelsOverview5 />
            </div>
        </div>
    );
}

function Card() {
    return (
        <div
            className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col items-start p-px relative rounded-[14px] shrink-0"
            data-name="Card"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <CardContent />
        </div>
    );
}

function Layer() {
    return (
        <div
            className="[grid-area:1_/_1] h-[49.254px] ml-0 mt-0 relative w-[49.255px]"
            data-name="Layer 1"
        >
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 50 50"
            >
                <g id="Layer 1">
                    <path
                        d={svgPaths.pf57d500}
                        fill="var(--fill-0, #4C9C2E)"
                        id="Vector"
                    />
                    <path
                        d={svgPaths.p38bc6800}
                        fill="var(--fill-0, #4C9C2E)"
                        id="Vector_2"
                    />
                    <path
                        d={svgPaths.p14e64700}
                        fill="var(--fill-0, #4C9C2E)"
                        id="Vector_3"
                    />
                    <path
                        d={svgPaths.p1eb50900}
                        fill="var(--fill-0, #4C9C2E)"
                        id="Vector_4"
                    />
                    <path
                        d={svgPaths.p21b46600}
                        fill="var(--fill-0, white)"
                        id="Vector_5"
                    />
                </g>
            </svg>
        </div>
    );
}

function Layer1() {
    return (
        <div
            className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
            data-name="Layer 2"
        >
            <Layer />
        </div>
    );
}

function Badge1() {
    return (
        <div
            className="bg-[#2b4c55] h-[22px] relative rounded-[8px] shrink-0 w-[119.656px]"
            data-name="Badge"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[119.656px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Digital Commerce
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function ChannelsOverview6() {
    return (
        <div
            className="absolute content-stretch flex h-[48px] items-start justify-between left-[24px] top-[24px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Layer1 />
            <Badge1 />
        </div>
    );
}

function ChannelsOverview7() {
    return (
        <div
            className="absolute h-[32px] left-[24px] top-[88px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                WebstaurantStore
            </p>
        </div>
    );
}

function ChannelsOverview8() {
    return (
        <div
            className="absolute h-[24px] left-[24px] top-[128px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                E-Commerce at Scale
            </p>
        </div>
    );
}

function ChannelsOverview9() {
    return (
        <div
            className="absolute h-[52px] left-[24px] top-[168px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[552px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Leading e-commerce platform for restaurant supplies and
                equipment with extensive catalog and nationwide reach.
            </p>
        </div>
    );
}

function Icon3() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p32887f80}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p35b3faa0}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p188b8380}
                        id="Vector_3"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3694d280}
                        id="Vector_4"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text5() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[90.531px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Customer Base:
            </p>
        </div>
    );
}

function Text6() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[90.53px] top-px w-[200.922px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                All segments, nationwide reach
            </p>
        </div>
    );
}

function Container5() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[291.453px]"
            data-name="Container"
        >
            <Text5 />
            <Text6 />
        </div>
    );
}

function Container6() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon3 />
            <Container5 />
        </div>
    );
}

function Icon4() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p3155f180}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.pea6a680}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text7() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[83.078px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Key Strengths:
            </p>
        </div>
    );
}

function Text8() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[83.08px] top-px w-[334.594px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Extensive catalog, competitive pricing, fast shipping
            </p>
        </div>
    );
}

function Container7() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[417.672px]"
            data-name="Container"
        >
            <Text7 />
            <Text8 />
        </div>
    );
}

function Container8() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon4 />
            <Container7 />
        </div>
    );
}

function ChannelsOverview10() {
    return (
        <div
            className="absolute box-border content-stretch flex flex-col gap-[12px] h-[77px] items-start left-[24px] pb-px pt-0 px-0 top-[244px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container6 />
            <Container8 />
        </div>
    );
}

function Text9() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[72.547px]"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[72.547px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#007161] text-[14px] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Learn More
                </p>
            </div>
        </div>
    );
}

function Icon5() {
    return (
        <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d="M6 12L10 8L6 4"
                        id="Vector"
                        stroke="var(--stroke-0, #007161)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function ChannelsOverview11() {
    return (
        <div
            className="absolute content-stretch flex h-[20px] items-center left-[24px] top-[345px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Text9 />
            <Icon5 />
        </div>
    );
}

function CardContent1() {
    return (
        <div
            className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[626px]"
            data-name="CardContent"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[626px]">
                <ChannelsOverview6 />
                <ChannelsOverview7 />
                <ChannelsOverview8 />
                <ChannelsOverview9 />
                <ChannelsOverview10 />
                <ChannelsOverview11 />
            </div>
        </div>
    );
}

function Card1() {
    return (
        <div
            className="[grid-area:1_/_1] bg-white box-border content-stretch flex flex-col items-start p-px relative rounded-[14px] shrink-0"
            data-name="Card"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <CardContent1 />
        </div>
    );
}

function Company() {
    return (
        <div className="absolute inset-0 rounded-[3.7px]" data-name="company">
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none rounded-[3.7px]"
            >
                {/* Figma asset images removed - not compatible with webpack */}
                <div className="absolute bg-[#359668] inset-0 rounded-[3.7px]" />
            </div>
        </div>
    );
}

function Group3() {
    return (
        <div className="absolute inset-[14.19%_9.37%_15.35%_8.95%]">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 41 35"
            >
                <g id="Group 221">
                    <path
                        d={svgPaths.p220c5480}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                    <g id="Group">
                        <path
                            d={svgPaths.p3226a680}
                            fill="var(--fill-0, white)"
                            id="Vector_2"
                        />
                        <path
                            d={svgPaths.p1c5a2480}
                            fill="var(--fill-0, white)"
                            id="Vector_3"
                        />
                    </g>
                    <path
                        d={svgPaths.p32b69700}
                        fill="var(--fill-0, white)"
                        id="Vector_4"
                    />
                </g>
            </svg>
        </div>
    );
}

function Badge2() {
    return (
        <div
            className="bg-[#2b4c55] h-[22px] relative rounded-[8px] shrink-0 w-[147.891px]"
            data-name="Badge"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[147.891px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >{`Retail & Small Business`}</p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function ChannelsOverview12() {
    return (
        <div
            className="absolute content-stretch flex h-[48px] items-start justify-between left-[24px] top-[24px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                className="relative shrink-0 size-[49.254px]"
                data-name="Logos"
            >
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border relative size-[49.254px]">
                    <Company />
                    <Group3 />
                </div>
            </div>
            <Badge2 />
        </div>
    );
}

function ChannelsOverview13() {
    return (
        <div
            className="absolute h-[32px] left-[24px] top-[88px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                The Restaurant Store
            </p>
        </div>
    );
}

function ChannelsOverview14() {
    return (
        <div
            className="absolute h-[24px] left-[24px] top-[128px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Retail Convenience
            </p>
        </div>
    );
}

function ChannelsOverview15() {
    return (
        <div
            className="absolute h-[52px] left-[24px] top-[168px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[522px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Direct-to-operator retail channel serving restaurant
                professionals with immediate product availability and hands-on
                support.
            </p>
        </div>
    );
}

function Icon6() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p32887f80}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p35b3faa0}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p188b8380}
                        id="Vector_3"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3694d280}
                        id="Vector_4"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text10() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[90.531px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Customer Base:
            </p>
        </div>
    );
}

function Text11() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[90.53px] top-px w-[246.266px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Independent restaurants, small chains
            </p>
        </div>
    );
}

function Container9() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[336.797px]"
            data-name="Container"
        >
            <Text10 />
            <Text11 />
        </div>
    );
}

function Container10() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon6 />
            <Container9 />
        </div>
    );
}

function Icon7() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p3155f180}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.pea6a680}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text12() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[83.078px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Key Strengths:
            </p>
        </div>
    );
}

function Text13() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[83.08px] top-px w-[389.484px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Immediate availability, retail convenience, hands-on support
            </p>
        </div>
    );
}

function Container11() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[472.562px]"
            data-name="Container"
        >
            <Text12 />
            <Text13 />
        </div>
    );
}

function Container12() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon7 />
            <Container11 />
        </div>
    );
}

function ChannelsOverview16() {
    return (
        <div
            className="absolute box-border content-stretch flex flex-col gap-[12px] h-[77px] items-start left-[24px] pb-px pt-0 px-0 top-[244px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container10 />
            <Container12 />
        </div>
    );
}

function Text14() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[72.547px]"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[72.547px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#007161] text-[14px] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Learn More
                </p>
            </div>
        </div>
    );
}

function Icon8() {
    return (
        <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d="M6 12L10 8L6 4"
                        id="Vector"
                        stroke="var(--stroke-0, #007161)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function ChannelsOverview17() {
    return (
        <div
            className="absolute content-stretch flex h-[20px] items-center left-[24px] top-[345px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Text14 />
            <Icon8 />
        </div>
    );
}

function CardContent2() {
    return (
        <div
            className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[626px]"
            data-name="CardContent"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[626px]">
                <ChannelsOverview12 />
                <ChannelsOverview13 />
                <ChannelsOverview14 />
                <ChannelsOverview15 />
                <ChannelsOverview16 />
                <ChannelsOverview17 />
            </div>
        </div>
    );
}

function Card2() {
    return (
        <div
            className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col items-start p-px relative rounded-[14px] shrink-0"
            data-name="Card"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <CardContent2 />
        </div>
    );
}

function Badge3() {
    return (
        <div
            className="bg-[#2b4c55] h-[22px] relative rounded-[8px] shrink-0 w-[159.25px]"
            data-name="Badge"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[159.25px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Commercial Foodservice
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function ChannelsOverview18() {
    return (
        <div
            className="absolute content-stretch flex h-[48px] items-start justify-between left-[24px] top-[24px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                className="bg-[#1d7e5d] relative rounded-[8.152px] shrink-0 size-[49.254px]"
                data-name="Logos"
            >
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[8.41px] items-center justify-center p-[8.41px] relative size-[49.254px]">
                    <div
                        className="h-[20.523px] relative shrink-0 w-[35.915px]"
                        data-name="Vector"
                    >
                        <svg
                            className="block size-full"
                            fill="none"
                            preserveAspectRatio="none"
                            viewBox="0 0 36 21"
                        >
                            <path
                                d={svgPaths.pf4cc2f0}
                                fill="var(--fill-0, white)"
                                id="Vector"
                            />
                        </svg>
                    </div>
                </div>
            </div>
            <Badge3 />
        </div>
    );
}

function ChannelsOverview19() {
    return (
        <div
            className="absolute h-[24px] left-[24px] top-[128px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5b5b5c] text-[16px] text-nowrap top-0 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Local Expertise Nationwide
            </p>
        </div>
    );
}

function ChannelsOverview20() {
    return (
        <div
            className="absolute h-[52px] left-[24px] top-[168px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[26px] left-0 text-[#5b5b5c] text-[16px] top-0 w-[553px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Specialized foodservice equipment and supply solutions with deep
                market knowledge and service excellence.
            </p>
        </div>
    );
}

function Icon9() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p32887f80}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3b6ee540}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p188b8380}
                        id="Vector_3"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.p3694d280}
                        id="Vector_4"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text15() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[90.531px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Customer Base:
            </p>
        </div>
    );
}

function Text16() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[90.53px] top-px w-[281.641px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Regional restaurants, institutional operators
            </p>
        </div>
    );
}

function Container13() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[372.172px]"
            data-name="Container"
        >
            <Text15 />
            <Text16 />
        </div>
    );
}

function Container14() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon9 />
            <Container13 />
        </div>
    );
}

function Icon10() {
    return (
        <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p3155f180}
                        id="Vector"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                    <path
                        d={svgPaths.pea6a680}
                        id="Vector_2"
                        stroke="var(--stroke-0, #5B5B5C)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text17() {
    return (
        <div
            className="absolute content-stretch flex h-[16px] items-start left-0 top-[3px] w-[83.078px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Key Strengths:
            </p>
        </div>
    );
}

function Text18() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-[83.08px] top-px w-[398.828px]"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-slate-800 whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Product expertise, local market knowledge, service excellence
            </p>
        </div>
    );
}

function Container15() {
    return (
        <div
            className="absolute h-[20px] left-[24px] top-0 w-[481.906px]"
            data-name="Container"
        >
            <Text17 />
            <Text18 />
        </div>
    );
}

function Container16() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Icon10 />
            <Container15 />
        </div>
    );
}

function ChannelsOverview21() {
    return (
        <div
            className="absolute box-border content-stretch flex flex-col gap-[12px] h-[77px] items-start left-[24px] pb-px pt-0 px-0 top-[244px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container14 />
            <Container16 />
        </div>
    );
}

function Text19() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[72.547px]"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[72.547px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[#007161] text-[14px] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Learn More
                </p>
            </div>
        </div>
    );
}

function Icon11() {
    return (
        <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d="M6 12L10 8L6 4"
                        id="Vector"
                        stroke="var(--stroke-0, #007161)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function ChannelsOverview22() {
    return (
        <div
            className="absolute content-stretch flex h-[20px] items-center left-[24px] top-[345px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <Text19 />
            <Icon11 />
        </div>
    );
}

function Company1() {
    return (
        <div
            className="absolute bg-[#f89728] box-border content-stretch flex flex-col gap-[8.41px] inset-0 items-center justify-center p-[8.41px] rounded-[8.152px]"
            data-name="company"
        />
    );
}

function Group4() {
    return (
        <div className="absolute inset-[39.06%_9.39%_39.06%_7.82%]">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 41 11"
            >
                <g id="Group 229">
                    <path
                        d={svgPaths.p13cbe00}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                    <path
                        d={svgPaths.p1473ee80}
                        fill="var(--fill-0, white)"
                        id="Vector_2"
                    />
                    <path
                        d={svgPaths.p25265900}
                        fill="var(--fill-0, white)"
                        id="Vector_3"
                    />
                    <path
                        d={svgPaths.p2b522000}
                        fill="var(--fill-0, white)"
                        id="Vector_4"
                    />
                    <path
                        d={svgPaths.p13185ec0}
                        fill="var(--fill-0, white)"
                        id="Vector_5"
                    />
                </g>
            </svg>
        </div>
    );
}

function ChannelsOverview23() {
    return (
        <div
            className="absolute h-[32px] left-[22px] top-[88px] w-[578px]"
            data-name="ChannelsOverview"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[32px] left-0 not-italic text-[32px] text-nowrap text-slate-800 top-0 whitespace-pre">
                CFSE + 11400
            </p>
        </div>
    );
}

function CardContent3() {
    return (
        <div
            className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[626px]"
            data-name="CardContent"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[626px]">
                <ChannelsOverview18 />
                <ChannelsOverview19 />
                <ChannelsOverview20 />
                <ChannelsOverview21 />
                <ChannelsOverview22 />
                <div
                    className="absolute left-[84px] size-[49.254px] top-[24px]"
                    data-name="Logos"
                >
                    <Company1 />
                    <Group4 />
                </div>
                <ChannelsOverview23 />
            </div>
        </div>
    );
}

function Card3() {
    return (
        <div
            className="[grid-area:2_/_1] bg-white box-border content-stretch flex flex-col items-start p-px relative rounded-[14px] shrink-0"
            data-name="Card"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <CardContent3 />
        </div>
    );
}

function Container17() {
    return (
        <div
            className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(2,_minmax(0px,_1fr))] h-[806px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Card />
            <Card1 />
            <Card2 />
            <Card3 />
        </div>
    );
}

function Container18() {
    return (
        <div
            className="content-stretch flex flex-col gap-[48px] h-[974px] items-start relative shrink-0 w-full"
            data-name="Container"
        >
            <Container />
            <Container17 />
        </div>
    );
}

function ChannelsOverview24() {
    return (
        <div
            className="absolute content-stretch flex flex-col gap-[80px] h-[974px] items-start left-[382px] top-[540px] w-[1280px]"
            data-name="ChannelsOverview"
        >
            <Container18 />
        </div>
    );
}

function Badge4() {
    return (
        <div
            className="absolute bg-[#007161] h-[22px] left-[571.34px] rounded-[8px] top-[2px] w-[137.312px]"
            data-name="Badge"
        >
            <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[137.312px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-center text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Detailed Comparison
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function Heading2() {
    return (
        <div
            className="absolute h-[48px] left-0 top-[40px] w-[1280px]"
            data-name="Heading 2"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[640.39px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">{`Channel Features & Services`}</p>
        </div>
    );
}

function Paragraph1() {
    return (
        <div
            className="absolute h-[56px] left-[256px] top-[104px] w-[768px]"
            data-name="Paragraph"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-[384.03px] text-[#5b5b5c] text-[20px] text-center top-0 translate-x-[-50%] w-[746px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Compare the features, services, and benefits across all our
                sales channels to find the best fit for your business.
            </p>
        </div>
    );
}

function Container19() {
    return (
        <div
            className="h-[160px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Badge4 />
            <Heading2 />
            <Paragraph1 />
        </div>
    );
}

function TableHead() {
    return (
        <div
            className="h-[89px] relative rounded-tl-[6px] shrink-0 w-[210px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none rounded-tl-[6px]"
            />
        </div>
    );
}

function ChannelsOverview25() {
    return (
        <div
            className="absolute h-[44px] left-0 top-0 w-[232px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[112.19px] text-[#007161] text-[14px] text-center text-nowrap top-[12px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                The Restaurant Store
            </p>
        </div>
    );
}

function TableHead1() {
    return (
        <div
            className="h-[44px] relative shrink-0 w-[240px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <ChannelsOverview25 />
        </div>
    );
}

function ChannelsOverview26() {
    return (
        <div
            className="absolute h-[44px] left-[8.5px] top-0 w-[344.5px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[172.27px] text-[#007161] text-[14px] text-center text-nowrap top-[12px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                WebstaurantStore
            </p>
        </div>
    );
}

function TableHead2() {
    return (
        <div
            className="h-[44px] relative shrink-0 w-[355px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <ChannelsOverview26 />
        </div>
    );
}

function ChannelsOverview27() {
    return (
        <div
            className="absolute h-[44px] left-[8.5px] top-0 w-[344.5px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[172.44px] text-[#007161] text-[14px] text-center text-nowrap top-[12px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Clark National Accounts
            </p>
        </div>
    );
}

function TableHead3() {
    return (
        <div
            className="h-[44px] relative shrink-0 w-[355px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <ChannelsOverview27 />
        </div>
    );
}

function ChannelsOverview28() {
    return (
        <div
            className="absolute h-[44px] left-[8px] top-0 w-[104.109px]"
            data-name="ChannelsOverview"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[52.16px] text-[#007161] text-[14px] text-center text-nowrap top-[12px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                CFSE/11400
            </p>
        </div>
    );
}

function TableHead4() {
    return (
        <div
            className="h-[44px] relative shrink-0 w-[119px]"
            data-name="TableHead"
        >
            <ChannelsOverview28 />
        </div>
    );
}

function TableRow() {
    return (
        <div
            className="bg-[#ddecec] h-[45px] relative rounded-tl-[6px] rounded-tr-[16px] shrink-0 w-full"
            data-name="TableRow"
        >
            <div className="content-stretch flex h-[45px] items-start overflow-clip relative rounded-[inherit] w-full">
                <TableHead />
                <TableHead1 />
                <TableHead2 />
                <TableHead3 />
                <TableHead4 />
            </div>
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-tl-[6px] rounded-tr-[16px]"
            />
        </div>
    );
}

function TableHead5() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[122px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[59.89px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableHead6() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[119px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.73px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableHead7() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[118px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.69px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Non-Plus
            </p>
        </div>
    );
}

function TableHead8() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[119px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.27px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Plus
            </p>
        </div>
    );
}

function TableHead9() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[118px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.48px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Platinum
            </p>
        </div>
    );
}

function TableHead10() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[119px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.34px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableHead11() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[118px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.52px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableHead12() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[118px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.23px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableHead13() {
    return (
        <div
            className="h-[45px] relative shrink-0 w-[119px]"
            data-name="TableHead"
        >
            <div
                aria-hidden="true"
                className="absolute border-0 border-[#d9d9d9] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-[60.23px] text-[14px] text-center text-neutral-800 text-nowrap top-[12.5px] translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                -
            </p>
        </div>
    );
}

function TableRow1() {
    return (
        <div
            className="bg-[#f7f8fb] relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <div className="flex flex-row items-center justify-end size-full">
                <div className="box-border content-stretch flex items-center justify-end px-px py-0 relative w-full">
                    <TableHead5 />
                    <TableHead6 />
                    <TableHead7 />
                    <TableHead8 />
                    <TableHead9 />
                    <TableHead10 />
                    <TableHead11 />
                    <TableHead12 />
                    <TableHead13 />
                </div>
            </div>
        </div>
    );
}

function TableHeader() {
    return (
        <div
            className="content-stretch flex flex-col items-start relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[1280px]"
            data-name="TableHeader"
        >
            <TableRow />
            <TableRow1 />
        </div>
    );
}

function TableCell() {
    return (
        <div
            className="absolute h-[37px] left-0 top-0 w-[1276px]"
            data-name="TableCell"
        >
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[8px] text-[#007161] text-[14px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                TARGET CUSTOMER PROFILE
            </p>
        </div>
    );
}

function TableRow2() {
    return (
        <div
            className="bg-[rgba(0,113,97,0.1)] h-[37px] relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell />
        </div>
    );
}

function TableCell1() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Description
            </p>
        </div>
    );
}

function TableCell2() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell3() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow3() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell1 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell2 key={i} />
            ))}
            <TableCell3 />
        </div>
    );
}

function TableCell4() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Avg Spend/Range
            </p>
        </div>
    );
}

function TableCell5() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell6() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow4() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell4 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell5 key={i} />
            ))}
            <TableCell6 />
        </div>
    );
}

function TableCell7() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                # of Locations
            </p>
        </div>
    );
}

function TableCell8() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell9() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow5() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell7 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell8 key={i} />
            ))}
            <TableCell9 />
        </div>
    );
}

function TableCell10() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Primary Lead Source
            </p>
        </div>
    );
}

function TableCell11() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell12() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow6() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell10 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell11 key={i} />
            ))}
            <TableCell12 />
        </div>
    );
}

function TableCell13() {
    return (
        <div
            className="absolute h-[37px] left-0 top-0 w-[1276px]"
            data-name="TableCell"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[8px] text-[#007161] text-[14px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                ENHANCED SERVICES
            </p>
        </div>
    );
}

function TableRow7() {
    return (
        <div
            className="bg-[rgba(0,113,97,0.1)] h-[37px] relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell13 />
        </div>
    );
}

function TableCell14() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Dedicated CS Rep
            </p>
        </div>
    );
}

function TableCell15() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell16() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow8() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell14 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell15 key={i} />
            ))}
            <TableCell16 />
        </div>
    );
}

function TableCell17() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Free Shipping (Most Items)
            </p>
        </div>
    );
}

function TableCell18() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell19() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow9() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell17 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell18 key={i} />
            ))}
            <TableCell19 />
        </div>
    );
}

function TableCell20() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >{`Discounted Shipping `}</p>
        </div>
    );
}

function TableCell21() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell22() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow10() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell20 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell21 key={i} />
            ))}
            <TableCell22 />
        </div>
    );
}

function TableCell23() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                No Liftgate Fees
            </p>
        </div>
    );
}

function TableCell24() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell25() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow11() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell23 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell24 key={i} />
            ))}
            <TableCell25 />
        </div>
    );
}

function TableCell26() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Priority Order Processing
            </p>
        </div>
    );
}

function TableCell27() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell28() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow12() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell26 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell27 key={i} />
            ))}
            <TableCell28 />
        </div>
    );
}

function TableCell29() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Member/Special Pricing
            </p>
        </div>
    );
}

function TableCell30() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell31() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow13() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell29 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell30 key={i} />
            ))}
            <TableCell31 />
        </div>
    );
}

function TableCell32() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Account Specific Promotions
            </p>
        </div>
    );
}

function TableCell33() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell34() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow14() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell32 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell33 key={i} />
            ))}
            <TableCell34 />
        </div>
    );
}

function TableCell35() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Custom Product Warehousing
            </p>
        </div>
    );
}

function TableCell36() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell37() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow15() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell35 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell36 key={i} />
            ))}
            <TableCell37 />
        </div>
    );
}

function TableCell38() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Opening Order Assistance
            </p>
        </div>
    );
}

function TableCell39() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell40() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow16() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell38 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell39 key={i} />
            ))}
            <TableCell40 />
        </div>
    );
}

function TableCell41() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Terms (On Our Books)
            </p>
        </div>
    );
}

function TableCell42() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell43() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow17() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell41 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell42 key={i} />
            ))}
            <TableCell43 />
        </div>
    );
}

function TableCell44() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Onsite Visits
            </p>
        </div>
    );
}

function TableCell45() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell46() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow18() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell44 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell45 key={i} />
            ))}
            <TableCell46 />
        </div>
    );
}

function TableCell47() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                New Store Equipment Packages
            </p>
        </div>
    );
}

function TableCell48() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell49() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow19() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell47 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell48 key={i} />
            ))}
            <TableCell49 />
        </div>
    );
}

function TableCell50() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Onsite Support for New Packages
            </p>
        </div>
    );
}

function TableCell51() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell52() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow20() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell50 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell51 key={i} />
            ))}
            <TableCell52 />
        </div>
    );
}

function TableCell53() {
    return (
        <div
            className="absolute h-[37px] left-0 top-0 w-[1280px]"
            data-name="TableCell"
        >
            <p
                className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[20px] left-[8px] text-[#007161] text-[14px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                ENHANCED FEATURES
            </p>
        </div>
    );
}

function TableRow21() {
    return (
        <div
            className="bg-[rgba(0,113,97,0.1)] h-[37px] relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell53 />
        </div>
    );
}

function TableCell54() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Regional Inventory Awareness
            </p>
        </div>
    );
}

function TableCell55() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell56() {
    return (
        <div className="h-[33px] shrink-0 w-[119px]" data-name="TableCell" />
    );
}

function TableRow22() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell54 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell55 key={i} />
            ))}
            <TableCell56 />
        </div>
    );
}

function TableCell57() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Better Order Tracking
            </p>
        </div>
    );
}

function TableCell58() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell59() {
    return (
        <div className="h-[33px] shrink-0 w-[119px]" data-name="TableCell" />
    );
}

function TableRow23() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell57 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell58 key={i} />
            ))}
            <TableCell59 />
        </div>
    );
}

function TableCell60() {
    return (
        <div
            className="h-[33px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Multi Location Approval system
            </p>
        </div>
    );
}

function TableCell61() {
    return (
        <div
            className="basis-0 grow h-[33px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell62() {
    return (
        <div className="h-[33px] shrink-0 w-[119px]" data-name="TableCell" />
    );
}

function TableRow24() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <TableCell60 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell61 key={i} />
            ))}
            <TableCell62 />
        </div>
    );
}

function TableCell63() {
    return (
        <div
            className="h-[32px] relative shrink-0 w-[210px]"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[8px] text-[#5b5b5c] text-[12px] text-nowrap top-[8.5px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Sync w/ProcureNow Software
            </p>
        </div>
    );
}

function TableCell64() {
    return (
        <div
            className="basis-0 grow h-[32.5px] min-h-px min-w-px relative shrink-0"
            data-name="TableCell"
        >
            <div
                aria-hidden="true"
                className="absolute border-[#d9d9d9] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
            />
        </div>
    );
}

function TableCell65() {
    return (
        <div
            className="basis-0 grow h-[32.5px] min-h-px min-w-px shrink-0"
            data-name="TableCell"
        />
    );
}

function TableRow25() {
    return (
        <div
            className="content-stretch flex items-center relative shrink-0 w-full"
            data-name="TableRow"
        >
            <TableCell63 />
            {[...Array(8).keys()].map((_, i) => (
                <TableCell64 key={i} />
            ))}
            <TableCell65 />
        </div>
    );
}

function TableBody() {
    return (
        <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-[1280px]"
            data-name="TableBody"
        >
            <TableRow2 />
            <TableRow3 />
            <TableRow4 />
            <TableRow5 />
            <TableRow6 />
            <TableRow7 />
            <TableRow8 />
            <TableRow9 />
            <TableRow10 />
            <TableRow11 />
            <TableRow12 />
            <TableRow13 />
            <TableRow14 />
            <TableRow15 />
            <TableRow16 />
            <TableRow17 />
            <TableRow18 />
            <TableRow19 />
            <TableRow20 />
            <TableRow21 />
            <TableRow22 />
            <TableRow23 />
            <TableRow24 />
            <TableRow25 />
        </div>
    );
}

function Table() {
    return (
        <div
            className="content-stretch flex flex-col items-start overflow-clip relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full"
            data-name="Table"
        >
            <TableHeader />
            <TableBody />
        </div>
    );
}

function Icon12() {
    return (
        <div className="relative shrink-0 size-[16px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 16 16"
            >
                <g id="Icon">
                    <path
                        d={svgPaths.p39be50}
                        id="Vector"
                        stroke="var(--stroke-0, #00A63E)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.33333"
                    />
                </g>
            </svg>
        </div>
    );
}

function Text20() {
    return (
        <div
            className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-full">
                <p
                    className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Available
                </p>
            </div>
        </div>
    );
}

function Container20() {
    return (
        <div
            className="h-[16px] relative shrink-0 w-[73.172px]"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[16px] items-center relative w-[73.172px]">
                <Icon12 />
                <Text20 />
            </div>
        </div>
    );
}

function Badge5() {
    return (
        <div
            className="bg-[#fef9c2] h-[21px] relative rounded-[8px] shrink-0 w-[48.016px]"
            data-name="Badge"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21px] items-center justify-center overflow-clip px-[7px] py-[3px] relative rounded-[inherit] w-[48.016px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[15px] relative shrink-0 text-[#894b00] text-[10px] text-nowrap whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Testing
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function Text21() {
    return (
        <div
            className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-full">
                <p
                    className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    In Development
                </p>
            </div>
        </div>
    );
}

function Container21() {
    return (
        <div
            className="h-[21px] relative shrink-0 w-[143.016px]"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[21px] items-center relative w-[143.016px]">
                <Badge5 />
                <Text21 />
            </div>
        </div>
    );
}

function Badge6() {
    return (
        <div
            className="basis-0 bg-blue-100 grow h-[21px] min-h-px min-w-px relative rounded-[8px] shrink-0"
            data-name="Badge"
        >
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21px] items-center justify-center px-[7px] py-[3px] relative w-full">
                    <p
                        className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[15px] relative shrink-0 text-[#193cb8] text-[10px] text-nowrap whitespace-pre"
                        style={{ fontVariationSettings: "'opsz' 14" }}
                    >
                        Future
                    </p>
                </div>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function Text22() {
    return (
        <div
            className="h-[16px] relative shrink-0 w-[44.359px]"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[44.359px]">
                <p
                    className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b5b5c] text-[12px] text-nowrap whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Planned
                </p>
            </div>
        </div>
    );
}

function Container22() {
    return (
        <div
            className="h-[21px] relative shrink-0 w-[97.422px]"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[21px] items-center relative w-[97.422px]">
                <Badge6 />
                <Text22 />
            </div>
        </div>
    );
}

function Container23() {
    return (
        <div
            className="basis-0 box-border content-stretch flex gap-[24px] grow items-center justify-center min-h-px min-w-px pb-0 pt-px px-0 relative shrink-0 w-full"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border-[1px_0px_0px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container20 />
            <Container21 />
            <Container22 />
        </div>
    );
}

function Container24() {
    return (
        <div
            className="h-[959px] relative rounded-[16px] shrink-0 w-full"
            data-name="Container"
        >
            <div className="content-stretch flex flex-col h-[959px] items-start overflow-clip relative rounded-[inherit] w-full">
                <Table />
                <Container23 />
            </div>
            <div
                aria-hidden="true"
                className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]"
            />
        </div>
    );
}

function Section() {
    return (
        <div
            className="content-stretch flex flex-col gap-[48px] h-[1167px] items-start relative shrink-0 w-[1280px]"
            data-name="Section"
        >
            <Container19 />
            <Container24 />
        </div>
    );
}

function ChannelsOverview29() {
    return (
        <div
            className="absolute bg-white box-border content-stretch flex flex-col gap-[48px] h-[1349px] items-center justify-center left-0 pb-0 pt-[80px] px-[322px] top-[1533px] w-[2044px]"
            data-name="ChannelsOverview"
        >
            <Section />
        </div>
    );
}

function Container25() {
    return (
        <div
            className="absolute bg-white blur-3xl filter left-[1620px] rounded-[3.35544e+07px] size-[384px] top-[40px]"
            data-name="Container"
        />
    );
}

function Container26() {
    return (
        <div
            className="absolute bg-white blur-3xl filter left-[80px] rounded-[3.35544e+07px] size-[320px] top-[60px]"
            data-name="Container"
        />
    );
}

function Container27() {
    return (
        <div
            className="absolute h-[460px] left-0 opacity-10 top-0 w-[2044px]"
            data-name="Container"
        >
            <Container25 />
            <Container26 />
        </div>
    );
}

function Badge7() {
    return (
        <div
            className="absolute bg-[rgba(255,255,255,0.15)] h-[22px] left-0 rounded-[8px] top-[2px] w-[135.453px]"
            data-name="Badge"
        >
            <div className="box-border content-stretch flex gap-[4px] h-[22px] items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] w-[135.453px]">
                <p
                    className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Distribution Network
                </p>
            </div>
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
        </div>
    );
}

function Heading() {
    return (
        <div
            className="absolute h-[56px] left-0 top-[48px] w-[743.656px]"
            data-name="Heading 1"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[56px] left-0 not-italic text-[56px] text-nowrap text-white top-[-1px] whitespace-pre">
                Our Channels
            </p>
        </div>
    );
}

function Paragraph2() {
    return (
        <div
            className="absolute h-[65px] left-0 top-[128px] w-[743.656px]"
            data-name="Paragraph"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[32.5px] left-0 text-[20px] text-[rgba(255,255,255,0.9)] top-0 w-[708px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Four strategic channels, one unified mission: delivering
                exceptional value and service to every customer we serve.
            </p>
        </div>
    );
}

function Icon13() {
    return (
        <div className="relative shrink-0 size-[20px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 20 20"
            >
                <g clipPath="url(#clip0_1_1971)" id="Icon">
                    <path
                        d={svgPaths.p14d24500}
                        id="Vector"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                    <path
                        d={svgPaths.p3e012060}
                        id="Vector_2"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1_1971">
                        <rect fill="white" height="20" width="20" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
}

function Text23() {
    return (
        <div
            className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-nowrap text-white top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Multi-Channel Strategy
                </p>
            </div>
        </div>
    );
}

function Container28() {
    return (
        <div
            className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-0 top-0 w-[178.906px]"
            data-name="Container"
        >
            <Icon13 />
            <Text23 />
        </div>
    );
}

function Icon14() {
    return (
        <div className="relative shrink-0 size-[20px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 20 20"
            >
                <g clipPath="url(#clip0_1_1971)" id="Icon">
                    <path
                        d={svgPaths.p14d24500}
                        id="Vector"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                    <path
                        d={svgPaths.p3e012060}
                        id="Vector_2"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1_1971">
                        <rect fill="white" height="20" width="20" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
}

function Text24() {
    return (
        <div
            className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-nowrap text-white top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Unified Infrastructure
                </p>
            </div>
        </div>
    );
}

function Container29() {
    return (
        <div
            className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[194.91px] top-0 w-[165.344px]"
            data-name="Container"
        >
            <Icon14 />
            <Text24 />
        </div>
    );
}

function Icon15() {
    return (
        <div className="relative shrink-0 size-[20px]" data-name="Icon">
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 20 20"
            >
                <g clipPath="url(#clip0_1_1971)" id="Icon">
                    <path
                        d={svgPaths.p14d24500}
                        id="Vector"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                    <path
                        d={svgPaths.p3e012060}
                        id="Vector_2"
                        stroke="var(--stroke-0, white)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.66667"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1_1971">
                        <rect fill="white" height="20" width="20" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
}

function Text25() {
    return (
        <div
            className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0"
            data-name="Text"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-nowrap text-white top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Market Optimized
                </p>
            </div>
        </div>
    );
}

function Container30() {
    return (
        <div
            className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[376.25px] top-0 w-[143.219px]"
            data-name="Container"
        >
            <Icon15 />
            <Text25 />
        </div>
    );
}

function Container31() {
    return (
        <div
            className="absolute h-[20px] left-0 top-[225px] w-[743.656px]"
            data-name="Container"
        >
            <Container28 />
            <Container29 />
            <Container30 />
        </div>
    );
}

function Container32() {
    return (
        <div
            className="basis-0 grow h-[245px] min-h-px min-w-px relative shrink-0"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[245px] relative w-full">
                <Badge7 />
                <Heading />
                <Paragraph2 />
                <Container31 />
            </div>
        </div>
    );
}

function Container33() {
    return (
        <div
            className="h-[40px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[40px] left-[61.36px] text-[36px] text-center text-nowrap text-white top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                4
            </p>
        </div>
    );
}

function Container34() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-[61.5px] text-[14px] text-[rgba(255,255,255,0.8)] text-center text-nowrap top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Strategic Channels
            </p>
        </div>
    );
}

function Container35() {
    return (
        <div
            className="absolute bg-[rgba(255,255,255,0.1)] box-border content-stretch flex flex-col gap-[8px] h-[118px] items-start left-0 pb-px pt-[25px] px-[25px] rounded-[14px] top-0 w-[172.172px]"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <Container33 />
            <Container34 />
        </div>
    );
}

function Container36() {
    return (
        <div
            className="h-[40px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[40px] left-[61.42px] text-[36px] text-center text-nowrap text-white top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                ∞
            </p>
        </div>
    );
}

function Container37() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-[61.14px] text-[14px] text-[rgba(255,255,255,0.8)] text-center text-nowrap top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Market Segments
            </p>
        </div>
    );
}

function Container38() {
    return (
        <div
            className="absolute bg-[rgba(255,255,255,0.1)] box-border content-stretch flex flex-col gap-[8px] h-[118px] items-start left-[188.17px] pb-px pt-[25px] px-[25px] rounded-[14px] top-0 w-[172.172px]"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <Container36 />
            <Container37 />
        </div>
    );
}

function Container39() {
    return (
        <div
            className="h-[40px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[40px] left-[155.33px] text-[36px] text-center text-nowrap text-white top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                1
            </p>
        </div>
    );
}

function Container40() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="Container"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-[155.28px] text-[14px] text-[rgba(255,255,255,0.8)] text-center text-nowrap top-0 translate-x-[-50%] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Unified Mission
            </p>
        </div>
    );
}

function Container41() {
    return (
        <div
            className="absolute bg-[rgba(255,255,255,0.1)] box-border content-stretch flex flex-col gap-[8px] h-[118px] items-start left-0 pb-px pt-[25px] px-[25px] rounded-[14px] top-[134px] w-[360.344px]"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[14px]"
            />
            <Container39 />
            <Container40 />
        </div>
    );
}

function Container42() {
    return (
        <div
            className="h-[252px] relative shrink-0 w-[360.344px]"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[252px] relative w-[360.344px]">
                <Container35 />
                <Container38 />
                <Container41 />
            </div>
        </div>
    );
}

function Container43() {
    return (
        <div
            className="absolute content-stretch flex gap-[48px] h-[252px] items-center left-[446px] top-[128px] w-[1152px]"
            data-name="Container"
        >
            <Container32 />
            <Container42 />
        </div>
    );
}

function ChannelsOverview30() {
    return (
        <div
            className="absolute h-[460px] left-0 overflow-clip top-0 w-[2044px]"
            data-name="ChannelsOverview"
        >
            <Container27 />
            <Container43 />
        </div>
    );
}

function MainContent() {
    return (
        <div
            className="h-[2882px] relative shrink-0 w-full"
            data-name="Main Content"
        >
            <ChannelsOverview24 />
            <ChannelsOverview29 />
            <ChannelsOverview30 />
        </div>
    );
}

function Heading4() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-0 w-[1280px]"
            data-name="Heading 5"
        >
            <p
                className="basis-0 font-['DM_Sans:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#007161] text-[14px] text-center tracking-[0.98px] uppercase"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                PROJECTED GOALS
            </p>
        </div>
    );
}

function Heading5() {
    return (
        <div
            className="absolute h-[48px] left-0 top-[34px] w-[1280px]"
            data-name="Heading 2"
        >
            <p className="absolute font-['DM_Serif_Display:Regular',sans-serif] leading-[48px] left-[639.58px] not-italic text-[48px] text-center text-nowrap text-slate-800 top-0 translate-x-[-50%] whitespace-pre">{`2025 Stats & 2026 Projections`}</p>
        </div>
    );
}

function Paragraph3() {
    return (
        <div
            className="absolute h-[84px] left-[256px] top-[98px] w-[768px]"
            data-name="Paragraph"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-[384.02px] text-[#5b5b5c] text-[18px] text-center top-0 translate-x-[-50%] w-[762px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Looking ahead, we aim to drive steady growth through clear
                goals, innovation, and continuous improvement, building on our
                current momentum for lasting success.
            </p>
        </div>
    );
}

function Container44() {
    return (
        <div
            className="h-[182px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Heading4 />
            <Heading5 />
            <Paragraph3 />
        </div>
    );
}

function Card4() {
    return (
        <div
            className="bg-[#c4c4c4] h-[972px] relative rounded-[14px] shrink-0 w-[1280px]"
            data-name="Card"
        >
            <div
                aria-hidden="true"
                className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]"
            />
        </div>
    );
}

function Container45() {
    return (
        <div
            className="content-stretch flex flex-col gap-[64px] h-[1218px] items-center relative shrink-0 w-full"
            data-name="Container"
        >
            <Container44 />
            <Card4 />
        </div>
    );
}

function CompanyOverview() {
    return (
        <div
            className="h-[1378px] relative shrink-0 w-full"
            data-name="CompanyOverview"
        >
            <div className="size-full">
                <div className="box-border content-stretch flex flex-col h-[1378px] items-start pb-0 pt-[80px] px-[382px] relative w-full">
                    <Container45 />
                </div>
            </div>
        </div>
    );
}

function Group() {
    return (
        <div
            className="absolute bottom-[0.3%] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px] mask-size-[81.909px_39.877px] right-[0.26%] top-[0.01%]"
            data-name="Group"
            style={{ maskImage: `url('${imgGroup}')` }}
        >
            <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 82 40"
            >
                <g id="Group">
                    <path
                        d={svgPaths.p26214600}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                    <path
                        d={svgPaths.p1dc4d400}
                        fill="var(--fill-0, white)"
                        id="Vector_2"
                    />
                    <path
                        d={svgPaths.p3f6a3a70}
                        fill="var(--fill-0, white)"
                        id="Vector_3"
                    />
                    <path
                        d={svgPaths.pe717000}
                        fill="var(--fill-0, white)"
                        id="Vector_4"
                    />
                    <path
                        d={svgPaths.p1ea1e400}
                        fill="var(--fill-0, white)"
                        id="Vector_5"
                    />
                    <g id="Group_2">
                        <path
                            d={svgPaths.p2bc01a80}
                            fill="var(--fill-0, white)"
                            id="Vector_6"
                        />
                        <path
                            d={svgPaths.p1c6b81f0}
                            fill="var(--fill-0, white)"
                            id="Vector_7"
                        />
                        <path
                            d={svgPaths.pf940180}
                            fill="var(--fill-0, white)"
                            id="Vector_8"
                        />
                        <path
                            d={svgPaths.p326fd400}
                            fill="var(--fill-0, white)"
                            id="Vector_9"
                        />
                        <path
                            d={svgPaths.pb741ff0}
                            fill="var(--fill-0, white)"
                            id="Vector_10"
                        />
                        <path
                            d={svgPaths.p2d923500}
                            fill="var(--fill-0, white)"
                            id="Vector_11"
                        />
                        <path
                            d={svgPaths.p18eebf00}
                            fill="var(--fill-0, white)"
                            id="Vector_12"
                        />
                        <path
                            d={svgPaths.p3ae13800}
                            fill="var(--fill-0, white)"
                            id="Vector_13"
                        />
                        <path
                            d={svgPaths.p3f8d1600}
                            fill="var(--fill-0, white)"
                            id="Vector_14"
                        />
                        <path
                            d={svgPaths.p386c7570}
                            fill="var(--fill-0, white)"
                            id="Vector_15"
                        />
                    </g>
                </g>
            </svg>
        </div>
    );
}

function ClipPathGroup() {
    return (
        <div
            className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]"
            data-name="Clip path group"
        >
            <Group />
        </div>
    );
}

function ClarkLogo() {
    return (
        <div
            className="h-[40px] relative shrink-0 w-[82.125px]"
            data-name="ClarkLogo"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40px] overflow-clip relative rounded-[inherit] w-[82.125px]">
                <ClipPathGroup />
            </div>
        </div>
    );
}

function Text26() {
    return (
        <div
            className="content-stretch flex h-[21px] items-start relative shrink-0 w-full"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.4px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Playbook
            </p>
        </div>
    );
}

function Container46() {
    return (
        <div
            className="h-[24px] relative shrink-0 w-[77.078px]"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_0px_1px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none"
            />
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[24px] items-start pb-0 pl-[13px] pr-0 pt-px relative w-[77.078px]">
                <Text26 />
            </div>
        </div>
    );
}

function Container47() {
    return (
        <div
            className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-0 top-0 w-[624px]"
            data-name="Container"
        >
            <ClarkLogo />
            <Container46 />
        </div>
    );
}

function Paragraph4() {
    return (
        <div
            className="absolute h-[72px] left-0 top-[56px] w-[448px]"
            data-name="Paragraph"
        >
            <p
                className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-[rgba(255,255,255,0.7)] top-0 w-[432px]"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Guided by our core values and strategic framework, we deliver
                exceptional service and solutions to our customers every day at
                Clark Associates.
            </p>
        </div>
    );
}

function Container48() {
    return (
        <div
            className="absolute h-[148.797px] left-0 top-0 w-[624px]"
            data-name="Container"
        >
            <Container47 />
            <Paragraph4 />
        </div>
    );
}

function Heading3() {
    return (
        <div
            className="h-[28.797px] relative shrink-0 w-full"
            data-name="Heading 4"
        >
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[24px] text-nowrap text-white top-[-1px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Quick Links
            </p>
        </div>
    );
}

function Link() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[60.078px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Overview
            </p>
        </div>
    );
}

function ListItem() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link />
        </div>
    );
}

function Link1() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[77.281px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Core Values
            </p>
        </div>
    );
}

function ListItem1() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link1 />
        </div>
    );
}

function Link2() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[55.016px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Strategy
            </p>
        </div>
    );
}

function ListItem2() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link2 />
        </div>
    );
}

function Link3() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[61.766px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Initiatives
            </p>
        </div>
    );
}

function ListItem3() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link3 />
        </div>
    );
}

function List() {
    return (
        <div
            className="content-stretch flex flex-col gap-[8px] h-[104px] items-start relative shrink-0 w-full"
            data-name="List"
        >
            <ListItem />
            <ListItem1 />
            <ListItem2 />
            <ListItem3 />
        </div>
    );
}

function Container49() {
    return (
        <div
            className="absolute content-stretch flex flex-col gap-[16px] h-[148.797px] items-start left-[656px] top-0 w-[296px]"
            data-name="Container"
        >
            <Heading3 />
            <List />
        </div>
    );
}

function Heading6() {
    return (
        <div
            className="h-[28.797px] relative shrink-0 w-full"
            data-name="Heading 4"
        >
            <p
                className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[28.8px] left-0 text-[24px] text-nowrap text-white top-[-1px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Resources
            </p>
        </div>
    );
}

function Link4() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[59.875px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Channels
            </p>
        </div>
    );
}

function ListItem4() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link4 />
        </div>
    );
}

function Link5() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[89.922px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Core Services
            </p>
        </div>
    );
}

function ListItem5() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link5 />
        </div>
    );
}

function Link6() {
    return (
        <div
            className="absolute content-stretch flex h-[18px] items-start left-0 top-px w-[72.719px]"
            data-name="Link"
        >
            <p
                className="font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 9" }}
            >
                Team Wikis
            </p>
        </div>
    );
}

function ListItem6() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-full"
            data-name="List Item"
        >
            <Link6 />
        </div>
    );
}

function List1() {
    return (
        <div
            className="content-stretch flex flex-col gap-[8px] h-[76px] items-start relative shrink-0 w-full"
            data-name="List"
        >
            <ListItem4 />
            <ListItem5 />
            <ListItem6 />
        </div>
    );
}

function Container50() {
    return (
        <div
            className="absolute content-stretch flex flex-col gap-[16px] h-[148.797px] items-start left-[984px] top-0 w-[296px]"
            data-name="Container"
        >
            <Heading6 />
            <List1 />
        </div>
    );
}

function Container51() {
    return (
        <div
            className="h-[148.797px] relative shrink-0 w-full"
            data-name="Container"
        >
            <Container48 />
            <Container49 />
            <Container50 />
        </div>
    );
}

function Paragraph5() {
    return (
        <div
            className="h-[24px] relative shrink-0 w-[326.594px]"
            data-name="Paragraph"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[326.594px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-[rgba(255,255,255,0.7)] top-0 w-[327px]"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    © 2025 Clark Associates. All rights reserved.
                </p>
            </div>
        </div>
    );
}

function Link7() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[89.109px]"
            data-name="Link"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[89.109px]">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Privacy Policy
                </p>
            </div>
        </div>
    );
}

function Link8() {
    return (
        <div
            className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0"
            data-name="Link"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-full">
                <p
                    className="absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-[rgba(255,255,255,0.7)] text-nowrap top-0 whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 9" }}
                >
                    Terms of Service
                </p>
            </div>
        </div>
    );
}

function Container52() {
    return (
        <div
            className="h-[20px] relative shrink-0 w-[220.797px]"
            data-name="Container"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[24px] h-[20px] items-start relative w-[220.797px]">
                <Link7 />
                <Link8 />
            </div>
        </div>
    );
}

function Container53() {
    return (
        <div
            className="box-border content-stretch flex h-[57px] items-center justify-between pb-0 pt-px px-0 relative shrink-0 w-full"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border-[1px_0px_0px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none"
            />
            <Paragraph5 />
            <Container52 />
        </div>
    );
}

function Footer() {
    return (
        <div
            className="bg-[#0a1628] h-[333.797px] relative shrink-0 w-full"
            data-name="Footer"
        >
            <div className="size-full">
                <div className="box-border content-stretch flex flex-col gap-[32px] h-[333.797px] items-start pb-0 pt-[48px] px-[382px] relative w-full">
                    <Container51 />
                    <Container53 />
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <div
            className="absolute box-border content-stretch flex flex-col items-start left-0 pb-0 pt-[65px] px-0 top-0 w-[2044px]"
            data-name="App"
        >
            <MainContent />
            <CompanyOverview />
            <Footer />
        </div>
    );
}

function Group1() {
    return (
        <div
            className="absolute contents inset-[7.45%_0.26%_80.22%_48.98%]"
            data-name="Group"
        >
            <div
                className="absolute inset-[7.72%_45.34%_80.44%_48.98%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-40.225px_-3.085px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.p33ba5600}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.69%_40.25%_80.22%_55.11%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-45.261px_-3.073px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 4 5"
                >
                    <path
                        d={svgPaths.p34913e00}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.69%_35.7%_80.22%_59.66%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-48.997px_-3.073px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 4 5"
                >
                    <path
                        d={svgPaths.pb0c3a00}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.71%_29.64%_80.22%_64.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-53.028px_-3.083px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.pe888ef0}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.71%_23.41%_80.22%_70.93%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-58.254px_-3.083px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.p2221b500}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.93%_20.1%_80.45%_75.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-62.186px_-3.171px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 4 5"
                >
                    <path
                        d={svgPaths.p127cca00}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.72%_15.76%_80.44%_78.56%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-64.519px_-3.085px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.p19f4b500}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.45%_9.22%_80.44%_85.11%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-69.895px_-2.978px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.p4efcb00}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.93%_4.52%_80.45%_89.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-73.504px_-3.171px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 5 5"
                >
                    <path
                        d={svgPaths.pc44ba80}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[7.69%_0.26%_80.22%_95.1%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-78.104px_-3.073px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 4 5"
                >
                    <path
                        d={svgPaths.p14673400}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
        </div>
    );
}

function Group2() {
    return (
        <div
            className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]"
            data-name="Group"
        >
            <div
                className="absolute bottom-[0.3%] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0px] mask-size-[81.909px_39.877px] right-[11.31%] top-[0.01%]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 73 40"
                >
                    <path
                        d={svgPaths.p26214600}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[25.97%_66.18%_32.1%_15.81%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-12.982px_-10.384px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 15 17"
                >
                    <path
                        d={svgPaths.p1a6af300}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[25.16%_46.7%_32.09%_32.75%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-26.898px_-10.06px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 17 18"
                >
                    <path
                        d={svgPaths.p3e833a80}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[25.97%_25.64%_32.03%_53.52%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-43.952px_-10.384px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 18 17"
                >
                    <path
                        d={svgPaths.p14bf11c0}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <div
                className="absolute inset-[25.98%_0.27%_32.06%_73.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-60.222px_-10.39px] mask-size-[81.909px_39.877px]"
                data-name="Vector"
                style={{ maskImage: `url('${imgGroup}')` }}
            >
                <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 22 17"
                >
                    <path
                        d={svgPaths.p1a31e500}
                        fill="var(--fill-0, white)"
                        id="Vector"
                    />
                </svg>
            </div>
            <Group1 />
        </div>
    );
}

function ClipPathGroup1() {
    return (
        <div
            className="absolute bottom-[0.3%] contents left-0 right-[0.26%] top-[0.01%]"
            data-name="Clip path group"
        >
            <Group2 />
        </div>
    );
}

function ClarkLogo1() {
    return (
        <div
            className="basis-0 grow h-[40px] min-h-px min-w-px relative shrink-0"
            data-name="ClarkLogo"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40px] overflow-clip relative rounded-[inherit] w-full">
                <ClipPathGroup1 />
            </div>
        </div>
    );
}

function Text27() {
    return (
        <div
            className="content-stretch flex h-[21px] items-start relative shrink-0 w-full"
            data-name="Text"
        >
            <p
                className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.4px] whitespace-pre"
                style={{ fontVariationSettings: "'opsz' 14" }}
            >
                Playbook
            </p>
        </div>
    );
}

function Container54() {
    return (
        <div
            className="h-[24px] relative shrink-0 w-[81.875px]"
            data-name="Container"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_0px_1px] border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none"
            />
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[24px] items-start pb-0 pl-[13px] pr-0 pt-px relative w-[81.875px]">
                <Text27 />
            </div>
        </div>
    );
}

function Button() {
    return (
        <div
            className="h-[40px] relative shrink-0 w-[176px]"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] h-[40px] items-center relative w-[176px]">
                <ClarkLogo1 />
                <Container54 />
            </div>
        </div>
    );
}

function Button1() {
    return (
        <div
            className="h-[36px] relative rounded-[8px] shrink-0 w-[98.266px]"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[98.266px]">
                <p
                    className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Company
                </p>
            </div>
        </div>
    );
}

function Button2() {
    return (
        <div
            className="h-[36px] relative rounded-[8px] shrink-0 w-[96.063px]"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[96.063px]">
                <p
                    className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Channels
                </p>
            </div>
        </div>
    );
}

function Button3() {
    return (
        <div
            className="basis-0 grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-full">
                <p
                    className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Core Initiatives
                </p>
            </div>
        </div>
    );
}

function Button4() {
    return (
        <div
            className="h-[36px] relative rounded-[8px] shrink-0 w-[190px]"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[190px]">
                <p
                    className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Department Forecasts
                </p>
            </div>
        </div>
    );
}

function Button5() {
    return (
        <div
            className="h-[36px] relative rounded-[8px] shrink-0 w-[91.969px]"
            data-name="Button"
        >
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[36px] relative w-[91.969px]">
                <p
                    className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] left-[16px] text-[14px] text-[rgba(255,255,255,0.9)] text-nowrap top-[8px] whitespace-pre"
                    style={{ fontVariationSettings: "'opsz' 14" }}
                >
                    Archives
                </p>
            </div>
        </div>
    );
}

function Navigation() {
    return (
        <div
            className="h-[36px] relative shrink-0 w-[631px]"
            data-name="Navigation"
        >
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

function Container55() {
    return (
        <div
            className="content-stretch flex h-[64px] items-center justify-between relative shrink-0 w-full"
            data-name="Container"
        >
            <Button />
            <Navigation />
        </div>
    );
}

function Header() {
    return (
        <div
            className="absolute bg-[rgba(10,22,40,0.9)] box-border content-stretch flex flex-col h-[65px] items-start left-0 pb-px pt-0 px-[382px] top-0 w-[2044px]"
            data-name="Header"
        >
            <div
                aria-hidden="true"
                className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none"
            />
            <Container55 />
        </div>
    );
}

export default function BuildCompanyWebsite() {
    return (
        <div
            className="bg-white relative size-full"
            data-name="Build Company Website"
        >
            <App />
            <Header />
        </div>
    );
}
