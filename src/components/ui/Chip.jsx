import checkIcon from '../../assets/icons/check.svg';

/**
 * Translucent pill badge with check icon used in the "Our space" banner.
 */
export function Chip({ label }) {
  return (
    <div className="bg-[#ffffff29] inline-flex items-center gap-[8px] pl-[12px] pr-[16px] py-[8px] rounded-[999px] shrink-0">
      <img
        src={checkIcon}
        alt=""
        aria-hidden="true"
        className="size-[16px] shrink-0"
      />
      <span className="text-[14px] font-semibold leading-[1.2] text-[#fff8f0] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
