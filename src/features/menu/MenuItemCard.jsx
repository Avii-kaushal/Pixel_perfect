/**
 * Horizontal menu item card with square photo, Fraunces title, price, and description.
 */
export function MenuItemCard({ item, onSelect }) {
  return (
    <article
      onClick={() => onSelect?.(item)}
      className="bg-white border border-[#efe3d3] rounded-[24px] pl-[16px] pr-[24px] py-[16px] flex items-center gap-[20px] w-full cursor-pointer hover:border-[#d8c4ac] transition-colors"
    >
      <img
        src={item.image}
        alt={item.name}
        className="size-[112px] rounded-[16px] object-cover shrink-0"
      />
      <div className="flex-1 min-w-0 flex flex-col gap-[6px] items-start">
        <div className="flex flex-col gap-[4px] items-start w-full">
          <h3 className="font-display font-semibold text-[22px] leading-[1.3] text-[#2b1a12] w-full">
            {item.name}
          </h3>
          <p className="text-[18px] font-bold leading-[1.2] text-[#6b3e26] w-full">
            {item.priceFormatted}
          </p>
        </div>
        <p className="text-[14px] font-normal leading-[1.5] text-[#5c4a40] w-full">
          {item.description}
        </p>
      </div>
    </article>
  );
}
