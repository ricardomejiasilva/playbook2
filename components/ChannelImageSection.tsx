export function ChannelImageSection() {
  return (
    <div className="flex justify-center w-full py-8">
      <div className="relative bg-slate-100 rounded-[16px] w-[1024px] h-[576px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="box-border flex flex-col h-full items-start overflow-clip p-[8px] rounded-[inherit]">
          <div className="bg-[#c4c4c4] h-full w-full rounded-[8px]" />
        </div>
        <div aria-hidden="true" className="absolute border-8 border-solid border-white inset-0 pointer-events-none rounded-[16px]" />
      </div>
    </div>
  );
}
