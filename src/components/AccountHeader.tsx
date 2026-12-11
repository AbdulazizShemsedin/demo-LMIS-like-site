export function AccountHeader() {
  return (
    <header className="flex items-center gap-4 pt-1 pb-2">
      <div
        className="flex h-[70px] w-[70px] shrink-0 flex-col items-center justify-center rounded-full bg-[#e8f1fb] select-none"
        aria-label="Travel Agency Logo Placeholder"
      >
        <div className="relative mb-1 flex h-7 w-7 items-center justify-center">
          <span className="block h-6 w-6 rounded-full border-[3px] border-[#f26522]" />
          <span className="absolute h-2.5 w-2.5 rounded-full border-[2px] border-[#f26522]" />
        </div>
        <span className="text-[10px] font-extrabold tracking-wider text-[#0c2d48] leading-none">
          TRAVEL
        </span>
      </div>

      <div className="flex flex-col justify-center gap-2 text-[14px] text-[#6b7280]">
        <div>
          <span>Owner Name:</span>
        </div>
        <div>
          <span>Tele Birr Business Account #:</span>
        </div>
      </div>
    </header>
  );
}
