import { GlassTabBar } from "@/components/liquid-glass/glass-tab-bar";
import { APP_TABS } from "@/config/appNavigation";

const items = APP_TABS.map(({ value, label, icon }) => ({
  value,
  label,
  icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={icon} />
    </svg>
  ),
}));

export default function GlassBottomNav({ activeTab, onChange, children }) {
  return (
    <GlassTabBar
      aria-label="主导航"
      items={items}
      value={activeTab}
      onValueChange={onChange}
      className="glass-bottom-nav"
    >
      {children}
    </GlassTabBar>
  );
}
