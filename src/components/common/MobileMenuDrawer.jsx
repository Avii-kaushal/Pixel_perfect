import { X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';
import { Button } from '../ui/Button';

/**
 * Slide-over navigation drawer for mobile viewports.
 */
export function MobileMenuDrawer({ isOpen, onClose, onOpenCart }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-[#2b1a12]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-[300px] max-w-[85vw] h-full bg-[#fffbf6] px-[24px] py-[24px] flex flex-col justify-between shadow-2xl">
        <div className="flex flex-col gap-[32px]">
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-[24px] leading-[1.2] tracking-[-0.01em] text-[#2b1a12]">
              Hearth Coffee
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 text-[#2b1a12] hover:text-[#6b3e26] cursor-pointer"
            >
              <X className="size-[24px]" />
            </button>
          </div>
          <nav className="flex flex-col gap-[20px]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="text-[18px] font-medium leading-[1.3] text-[#2b1a12] hover:text-[#6b3e26] py-1 border-b border-[#efe3d3]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <Button
          label="Order online"
          onClick={() => {
            onClose();
            onOpenCart();
          }}
          className="w-full"
        />
      </div>
    </div>
  );
}
