import { TODAYS_SPECIAL } from '../../constants/menuData';

/**
 * Floating feature card highlighting today's special drink.
 */
export function TodaysSpecialCard({ onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(TODAYS_SPECIAL)}
      className="bg-white inline-flex items-center gap-[16px] pl-[12px] pr-[24px] py-[12px] rounded-[20px] shadow-[0px_12px_32px_0px_#2b1a1212] shrink-0 text-left cursor-pointer hover:shadow-[0px_16px_36px_0px_#2b1a121f] transition-shadow"
    >
      <img
        src={TODAYS_SPECIAL.image}
        alt={TODAYS_SPECIAL.name}
        className="size-[64px] rounded-[14px] object-cover shrink-0"
      />
      <div className="flex flex-col gap-[2px] items-start whitespace-nowrap">
        <span className="text-[14px] font-normal leading-[1.5] text-[#9a887c]">
          {TODAYS_SPECIAL.eyebrow}
        </span>
        <span className="text-[15px] font-bold leading-[1.3] text-[#2b1a12]">
          {TODAYS_SPECIAL.name}
        </span>
      </div>
      <span className="text-[18px] font-bold leading-[1.2] text-[#6b3e26] whitespace-nowrap">
        {TODAYS_SPECIAL.priceFormatted}
      </span>
    </button>
  );
}
