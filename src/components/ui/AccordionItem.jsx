import chevronDownIcon from '../../assets/icons/chevron-down.svg';
import chevronUpIcon from '../../assets/icons/chevron-up.svg';

/**
 * Accessible FAQ accordion item matching Figma Open/Closed variants.
 */
export function AccordionItem({ id, question, answer, isOpen, onToggle }) {
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <div
      className={`border-b border-[#efe3d3] py-[26px] w-full flex flex-col items-start ${
        isOpen ? 'gap-[12px]' : ''
      }`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex items-center gap-[16px] w-full text-left cursor-pointer"
      >
        <span className="flex-1 min-w-0 font-display font-semibold text-[22px] leading-[1.3] text-[#2b1a12]">
          {question}
        </span>
        <img
          src={isOpen ? chevronUpIcon : chevronDownIcon}
          alt=""
          aria-hidden="true"
          className="size-[24px] shrink-0"
        />
      </button>
      {isOpen && (
        <p
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="text-[16px] font-normal leading-[1.6] text-[#5c4a40] w-full"
        >
          {answer}
        </p>
      )}
    </div>
  );
}
