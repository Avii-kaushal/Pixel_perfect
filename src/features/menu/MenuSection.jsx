import { useMemo, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { MENU_ITEMS, MENU_TABS } from '../../constants/menuData';
import { MenuItemCard } from './MenuItemCard';
import { MenuTabs } from './MenuTabs';

/**
 * Menu showcase section with category filter tabs, 2-column desktop grid, and full-menu toggle.
 */
export function MenuSection({ onSelectItem }) {
  const [activeTab, setActiveTab] = useState(MENU_TABS[0]);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = useMemo(() => {
    if (showAll || activeTab === 'Coffee') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab, showAll]);

  const handleSelectTab = (tab) => {
    setShowAll(false);
    setActiveTab(tab);
  };

  return (
    <section
      id="menu"
      className="w-full px-[20px] py-[72px] gap-[28px] lg:p-[120px] lg:gap-[40px] flex flex-col items-center"
    >
      <SectionHeading
        eyebrow="Our menu"
        title="Made fresh, served warm"
        description="A few of our customers’ favourites, made with locally sourced ingredients."
      />

      <MenuTabs activeTab={activeTab} onSelectTab={handleSelectTab} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] w-full max-w-[1200px]">
        {visibleItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onSelect={onSelectItem} />
        ))}
      </div>

      <Button
        variant="secondary"
        label={showAll ? 'Show featured' : 'View full menu'}
        onClick={() => setShowAll((prev) => !prev)}
      />
    </section>
  );
}
