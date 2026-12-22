import cafeInteriorImg from '../../assets/images/cafe-interior.png';
import { Button } from '../../components/ui/Button';
import { Chip } from '../../components/ui/Chip';
import { SPACE_FEATURES } from '../../constants/spaceData';

/**
 * Full-bleed atmospheric café interior banner with gradient overlay and amenity chips.
 */
export function SpaceBannerSection() {
  const scrollToLocations = () => {
    document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative w-full h-[560px] px-[20px] py-[40px] lg:h-[640px] lg:px-[120px] lg:py-[80px] flex flex-col items-start justify-end overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={cafeInteriorImg}
          alt="Warm café interior with wooden counter and sunlit seating"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 banner-overlay-gradient" />
      </div>

      <div className="relative z-10 flex flex-col items-start gap-[20px] w-full lg:w-[640px]">
        <p className="text-[14px] font-bold leading-[1.2] tracking-[0.12em] uppercase text-[#fff8f0] w-full">
          Our space
        </p>

        <h2 className="font-display font-semibold text-[30px] leading-[1.2] tracking-[-0.005em] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.01em] text-[#fff8f0] w-full">
          A cosy corner to work, meet or unwind
        </h2>

        <p className="text-[18px] font-normal leading-[1.6] text-[#fff8f0]/85 w-full">
          Fast Wi-Fi, comfy seats and plenty of plugs. Stay as long as you like.
        </p>

        <div className="flex flex-wrap items-start gap-[10px] w-full">
          {SPACE_FEATURES.map((feature) => (
            <Chip key={feature} label={feature} />
          ))}
        </div>

        <Button
          variant="secondary"
          label="Find our café"
          showIcon
          onClick={scrollToLocations}
        />
      </div>
    </section>
  );
}
