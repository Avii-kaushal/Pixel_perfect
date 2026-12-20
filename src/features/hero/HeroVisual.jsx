import heroLatteImg from '../../assets/images/hero-latte.png';
import croissantImg from '../../assets/images/croissant.png';

/**
 * Overlapping arch latte photo, circular croissant photo, and rotated "Since 2014" badge.
 */
export function HeroVisual() {
  return (
    <div className="relative shrink-0 w-[350px] h-[400px] lg:w-[560px] lg:h-[600px]">
      <div className="absolute left-[20px] top-0 w-[280px] h-[360px] rounded-tl-[140px] rounded-tr-[140px] rounded-bl-[16px] rounded-br-[16px] lg:left-[40px] lg:w-[440px] lg:h-[560px] lg:rounded-tl-[220px] lg:rounded-tr-[220px] lg:rounded-bl-[24px] lg:rounded-br-[24px] shadow-[0px_20px_48px_0px_#2b1a122e] overflow-hidden">
        <img
          src={heroLatteImg}
          alt="Latte art served in a ceramic cup on a warm table"
          className="size-full object-cover pointer-events-none"
        />
      </div>

      <div className="absolute left-[222px] top-[264px] size-[130px] border-[5px] border-white rounded-full lg:left-[360px] lg:top-[390px] lg:size-[200px] lg:border-[8px] shadow-[0px_20px_48px_0px_#2b1a122e] overflow-hidden">
        <img
          src={croissantImg}
          alt="Freshly baked flaky butter croissant"
          className="size-full object-cover pointer-events-none"
        />
      </div>

      <div className="absolute left-[247px] top-[4.04px] size-[113.862px] lg:left-[404px] lg:top-[12.56px] lg:size-[156.56px] flex items-center justify-center pointer-events-none">
        <div className="-rotate-12 flex-none">
          <div className="bg-[#6b3e26] text-[#fff8f0] size-[96px] rounded-[48px] lg:size-[132px] lg:rounded-[66px] flex flex-col items-center justify-center text-center whitespace-nowrap">
            <p className="text-[14px] font-normal leading-[1.5]">Since</p>
            <p className="font-display font-semibold text-[20px] lg:text-[22px] leading-[1.3]">
              2014
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
