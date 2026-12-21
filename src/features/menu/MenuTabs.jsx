import { MENU_TABS } from '../../constants/menuData';

/**
 * Pill segmented control for filtering menu categories.
 */
export function MenuTabs({ activeTab, onSelectTab }) {
  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      className="bg-[#f6ebdd] p-[6px] rounded-[999px] inline-flex items-start gap-[4px]"
    >
      {MENU_TABS.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTab(tab)}
            className={`px-[18px] lg:px-[24px] py-[10px] rounded-[999px] text-[16px] font-semibold leading-[1.2] whitespace-nowrap cursor-pointer transition-colors ${
              isActive
                ? 'bg-[#6b3e26] text-[#fff8f0]'
                : 'text-[#5c4a40] hover:text-[#2b1a12]'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
