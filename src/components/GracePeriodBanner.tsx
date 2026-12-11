export function GracePeriodBanner() {
  return (
    <div
      role="alert"
      className="mt-4 flex items-start gap-3.5 rounded-lg border border-[#f3c6c3] bg-[#fdf3f2] px-5 py-3.5 text-[#982a26]"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#b43c38] text-[12px] font-semibold text-[#b43c38]"
      >
        !
      </span>
      <p className="text-[13.5px] leading-[1.45] sm:text-[14px]">
        You are granted a grace period of seven days, which means that you have
        one full week to complete the remaining commission amount without facing
        any penalties or consequences.
      </p>
    </div>
  );
}
