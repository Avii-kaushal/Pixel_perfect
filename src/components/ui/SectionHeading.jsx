/**
 * Centered section heading block with eyebrow, Fraunces display heading, and lead paragraph.
 */
export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="flex flex-col gap-[16px] items-center text-center w-full lg:w-[720px]">
      <p className="text-[14px] font-bold leading-[1.2] tracking-[0.12em] uppercase text-[#6b3e26] w-full">
        {eyebrow}
      </p>
      <h2 className="font-display font-semibold text-[30px] leading-[1.2] tracking-[-0.005em] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.01em] text-[#2b1a12] w-full">
        {title}
      </h2>
      <p className="text-[18px] font-normal leading-[1.6] text-[#5c4a40] w-full">
        {description}
      </p>
    </div>
  );
}
