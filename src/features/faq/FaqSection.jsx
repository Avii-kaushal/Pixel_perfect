import { useState } from 'react';
import { AccordionItem } from '../../components/ui/AccordionItem';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { FAQ_ITEMS } from '../../constants/faqData';

/**
 * Frequently asked questions section with interactive single-or-multi toggle accordion.
 */
export function FaqSection() {
  const [openIds, setOpenIds] = useState(() => new Set([FAQ_ITEMS[0].id]));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      className="w-full px-[20px] py-[72px] gap-[28px] lg:p-[120px] lg:gap-[40px] flex flex-col items-center"
    >
      <SectionHeading
        eyebrow="FAQ"
        title="Good to know"
        description="Answers to the questions we hear most often at the counter."
      />

      <div className="flex flex-col items-start w-full lg:w-[800px]">
        {FAQ_ITEMS.map((item) => (
          <AccordionItem
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
            isOpen={openIds.has(item.id)}
            onToggle={() => toggleItem(item.id)}
          />
        ))}
      </div>
    </section>
  );
}
