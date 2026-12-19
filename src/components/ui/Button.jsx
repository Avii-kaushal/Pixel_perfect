import arrowRightLight from '../../assets/icons/arrow-right.svg';
import arrowRightDark from '../../assets/icons/arrow-right-dark.svg';

/**
 * Pill button matching Figma Primary and Secondary button variants.
 */
export function Button({
  variant = 'primary',
  label,
  showIcon = false,
  className = '',
  type = 'button',
  onClick,
  ...rest
}) {
  const isSecondary = variant === 'secondary';
  const variantClasses = isSecondary
    ? 'bg-white border border-[#efe3d3] text-[#2b1a12] hover:bg-[#fff8f0]'
    : 'bg-[#6b3e26] text-[#fff8f0] hover:bg-[#5a321e]';

  const iconSrc = isSecondary ? arrowRightDark : arrowRightLight;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-[10px] px-[28px] py-[16px] rounded-[999px] font-semibold text-[16px] leading-[1.2] whitespace-nowrap cursor-pointer transition-colors ${variantClasses} ${className}`}
      {...rest}
    >
      <span>{label}</span>
      {showIcon && (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          className="size-[20px] shrink-0"
        />
      )}
    </button>
  );
}
