import { FOOTER_LINKS } from '../../constants/navigation';

/**
 * Dark espresso footer with logo, hours tagline, nav links, divider, and copyright.
 */
export function Footer() {
  return (
    <footer
      id="locations"
      className="bg-[#2b1a12] w-full px-[20px] pt-[56px] pb-[32px] lg:px-[120px] lg:pt-[72px] lg:pb-[40px] flex flex-col gap-[24px] lg:gap-[32px] items-center"
    >
      <a
        href="#top"
        className="font-display font-semibold text-[28px] leading-[1.2] tracking-[-0.01em] text-[#fff8f0] whitespace-nowrap"
      >
        Hearth Coffee
      </a>

      <p className="text-[16px] font-normal leading-[1.6] text-[#fff8f0]/70 text-center w-full lg:w-[520px]">
        Small-batch coffee, roasted with care. Open daily, 6:00 am – 9:00 pm.
      </p>

      <nav
        aria-label="Footer navigation"
        className="flex flex-wrap items-start justify-center gap-x-[20px] gap-y-[12px] lg:gap-x-[36px] w-full text-[16px] font-medium leading-[1.2] text-[#fff8f0]"
      >
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="opacity-85 hover:opacity-100 transition-opacity whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="bg-[#ffffff1f] h-px w-full" aria-hidden="true" />

      <p className="text-[14px] font-normal leading-[1.5] text-[#fff8f0]/55 text-center whitespace-nowrap">
        © 2026 Hearth Coffee. All rights reserved.
      </p>
    </footer>
  );
}
