import { Header } from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { HeroVisual } from './HeroVisual';
import { TodaysSpecialCard } from './TodaysSpecialCard';

/**
 * Hero section containing the site header, editorial copy, CTAs, special card, and layered photography.
 */
export function HeroSection({
  cartCount,
  onOpenCart,
  onOpenMobileMenu,
  onAddSpecial,
}) {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="hero-gradient w-full flex flex-col gap-[28px] pb-[56px] lg:gap-[24px] lg:pb-[96px] overflow-x-clip"
    >
      <Header
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        onOpenMobileMenu={onOpenMobileMenu}
      />

      <div className="w-full px-[20px] pt-[8px] flex flex-col items-center gap-[40px] lg:px-[120px] lg:pt-[32px] lg:flex-row lg:items-center lg:gap-[72px]">
        <div className="order-2 lg:order-1 shrink-0">
          <HeroVisual />
        </div>

        <div className="order-1 lg:order-2 flex-1 min-w-0 w-full flex flex-col items-start gap-[20px] lg:gap-[28px]">
          <div className="flex items-center gap-[12px]">
            <div className="bg-[#6b3e26] h-[2px] w-[32px] shrink-0" aria-hidden="true" />
            <p className="text-[14px] font-bold leading-[1.2] tracking-[0.12em] uppercase text-[#6b3e26] whitespace-nowrap">
              Freshly roasted every morning
            </p>
          </div>

          <h1 className="font-display font-semibold text-[42px] leading-[1.1] tracking-[-0.01em] lg:text-[68px] lg:leading-[1.05] lg:tracking-[-0.02em] text-[#2b1a12] w-full">
            Slow coffee for busy mornings
          </h1>

          <p className="text-[18px] font-normal leading-[1.6] text-[#5c4a40] w-full">
            Small-batch roasts, warm pastries and a cosy corner to slow down. Order ahead and skip the queue.
          </p>

          <div className="flex flex-col gap-[12px] items-start w-full lg:flex-row lg:w-auto">
            <Button
              label="Order now"
              showIcon
              onClick={onOpenCart}
              className="w-full lg:w-auto"
            />
            <Button
              variant="secondary"
              label="View menu"
              onClick={scrollToMenu}
              className="w-full lg:w-auto"
            />
          </div>

          <TodaysSpecialCard onSelect={onAddSpecial} />
        </div>
      </div>
    </section>
  );
}
