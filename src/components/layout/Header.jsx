import bagIcon from '../../assets/icons/bag.svg';
import menuIcon from '../../assets/icons/menu.svg';
import { NAV_LINKS } from '../../constants/navigation';
import { Button } from '../ui/Button';

/**
 * Responsive site header supporting mobile drawer trigger and desktop nav + CTA.
 */
export function Header({ cartCount, onOpenCart, onOpenMobileMenu }) {
  return (
    <header className="w-full px-[20px] py-[18px] lg:px-[120px] lg:py-[24px] flex items-center justify-between">
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={onOpenMobileMenu}
        aria-label="Open navigation menu"
        className="lg:hidden size-[26px] flex items-center justify-center cursor-pointer shrink-0"
      >
        <img src={menuIcon} alt="" aria-hidden="true" className="size-[26px]" />
      </button>

      {/* Desktop left navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden lg:flex items-center gap-[36px] w-[400px] shrink-0"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[16px] font-medium leading-[1.2] text-[#2b1a12] hover:text-[#6b3e26] transition-colors whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Brand logo */}
      <a
        href="#top"
        className="font-display font-semibold text-[28px] leading-[1.2] tracking-[-0.01em] text-[#2b1a12] whitespace-nowrap"
      >
        Hearth Coffee
      </a>

      {/* Mobile bag button */}
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
        className="lg:hidden relative size-[26px] flex items-center justify-center cursor-pointer shrink-0"
      >
        <img src={bagIcon} alt="" aria-hidden="true" className="size-[26px]" />
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6b3e26] text-[#fff8f0] text-[11px] font-bold flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      {/* Desktop right actions */}
      <div className="hidden lg:flex items-center justify-end gap-[20px] w-[400px] shrink-0">
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
          className="relative size-[24px] flex items-center justify-center cursor-pointer shrink-0"
        >
          <img src={bagIcon} alt="" aria-hidden="true" className="size-[24px]" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6b3e26] text-[#fff8f0] text-[11px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <Button label="Order online" onClick={onOpenCart} />
      </div>
    </header>
  );
}
