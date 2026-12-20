import { ANNOUNCEMENT_COPY } from '../../constants/navigation';

/**
 * Top full-width dark espresso announcement bar.
 */
export function AnnouncementBar() {
  return (
    <div className="bg-[#2b1a12] w-full px-[20px] lg:px-[120px] py-[10px] flex items-center justify-center">
      <p className="text-[14px] font-normal leading-[1.5] text-[#fff8f0] text-center whitespace-nowrap">
        <span>{ANNOUNCEMENT_COPY.mobile}</span>
        <span className="hidden md:inline whitespace-pre">
          {ANNOUNCEMENT_COPY.desktopSuffix}
        </span>
      </p>
    </div>
  );
}
