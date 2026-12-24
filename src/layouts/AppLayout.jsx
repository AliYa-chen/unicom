import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { whenSettled } from "@/components/liquid-glass/glass-layer";
import { GlassTabBarPanel } from "@/components/liquid-glass/glass-tab-bar";
import GlassBottomNav from "@/layouts/GlassBottomNav.jsx";
import SpotlightBackground from "@/layouts/SpotlightBackground.jsx";
import PrivacyModal from "@/features/privacy/components/PrivacyModal.jsx";
import { DEFAULT_APP_TAB, isAppTab } from "@/config/appNavigation";
import { useAccountStore, useAppSettings } from "@/store/AppProviders.jsx";

const DashboardView = lazy(() => import("@/views/DashboardView.jsx"));
const SpeedTestView = lazy(() => import("@/views/SpeedTestView.jsx"));
const SettingsView = lazy(() => import("@/views/SettingsView.jsx"));

// GlassTabBar passes className to the floating bar but has no data-* prop.
// Omit only that bar from the glass painted into cards and shared images.
function excludeBarFromBackdrops(root) {
  root?.querySelector(".glass-bottom-nav")?.setAttribute("data-glass-skip", "");
}

export default function AppLayout() {
  const { isDark, ...settings } = useAppSettings();
  const account = useAccountStore();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [privacyReturnFocus, setPrivacyReturnFocus] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [speedSettingsOpen, setSpeedSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(DEFAULT_APP_TAB);
  const [visitedTabs, setVisitedTabs] = useState(() => new Set([DEFAULT_APP_TAB]));
  const modalOpen = privacyOpen || loginOpen || speedSettingsOpen;

  // Recheck the backdrop after a theme change or when a dialog releases the page.
  // A resize in the same frame can leave the previous image in the kit's short-lived cache.
  useEffect(() => {
    const measure = () => {
      for (const host of document.querySelectorAll("[data-glass-host][data-glass-tone]")) {
        if (!host.closest("[hidden], [inert]")) host.dispatchEvent(new Event("glass-measure"));
      }
    };
    const frame = requestAnimationFrame(measure);
    let timer;
    whenSettled((id) => { timer = id; }, measure);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [isDark, modalOpen, settings.motionDisabled]);

  const openPrivacy = useCallback((returnFocusTarget = null) => {
    const target = returnFocusTarget?.isConnected
      ? returnFocusTarget
      : typeof document !== "undefined" ? document.activeElement : null;
    setPrivacyReturnFocus(typeof HTMLElement !== "undefined" && target instanceof HTMLElement ? target : null);
    setPrivacyOpen(true);
  }, []);

  const changeTab = useCallback((tab) => {
    if (!isAppTab(tab)) return;
    if (tab !== "usage") setLoginOpen(false);
    if (tab === activeTab) return;
    setVisitedTabs((current) => new Set(current).add(tab));
    setActiveTab(tab);
    window.scrollTo(0, 0);
  }, [activeTab]);

  // The controls inside a dialog take their own snapshots, independent of the pane's tint.
  // Exclude the page and its grid until the last dialog closes.
  return (
    <div
      className={`app-shell relative isolate min-h-dvh bg-zinc-50 dark:bg-zinc-900 ${isDark ? "dark" : ""}`}
      data-glass-skip={modalOpen ? "" : undefined}
    >
      <SpotlightBackground active={isDark && !settings.motionDisabled} paused={modalOpen || settings.motionDisabled} />
      <div
        ref={excludeBarFromBackdrops}
        className="relative z-[2]"
        inert={modalOpen}
        aria-hidden={modalOpen ? "true" : undefined}
      >
        <GlassBottomNav activeTab={activeTab} onChange={changeTab}>
          <GlassTabBarPanel value="usage" className="usage-page-shell">
            <Suspense fallback={null}>
              {visitedTabs.has("usage") && (
                <DashboardView
                  active={activeTab === "usage"}
                  loginOpen={loginOpen}
                  onLoginOpenChange={setLoginOpen}
                  onOpenPrivacy={openPrivacy}
                />
              )}
            </Suspense>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="speed">
            <Suspense fallback={null}>
              {visitedTabs.has("speed") && (
                <SpeedTestView
                  active={activeTab === "speed"}
                  settingsOpen={speedSettingsOpen}
                  onSettingsOpenChange={setSpeedSettingsOpen}
                  themeMode={settings.themeMode}
                  onThemeChange={settings.setTheme}
                />
              )}
            </Suspense>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="settings">
            <Suspense fallback={null}>
              {visitedTabs.has("settings") && (
                <SettingsView
                  themeMode={settings.themeMode}
                  onThemeChange={settings.setTheme}
                  saveAccountsInBrowser={account.saveAccountsInBrowser}
                  onSaveAccountsChange={account.setSaveAccountsInBrowser}
                  autoRefresh={settings.autoRefresh}
                  onAutoRefreshChange={settings.setAutoRefresh}
                  onOpenPrivacy={openPrivacy}
                />
              )}
            </Suspense>
          </GlassTabBarPanel>
        </GlassBottomNav>
      </div>
      <div id="app-top-modal-root" className="relative z-[130]" />
      <PrivacyModal
        open={privacyOpen}
        onOpenChange={setPrivacyOpen}
        returnFocusTarget={privacyReturnFocus}
      />
    </div>
  );
}
