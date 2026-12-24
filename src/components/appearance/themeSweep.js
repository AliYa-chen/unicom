import { flushSync } from "react-dom";
import { sweepFrom, sweepPage } from "@/components/liquid-glass/glass-sweep";
import { glassMotionQuery } from "@/components/appearance/motion";
import { resolveTheme } from "@/config/appearance";

export function selectThemeWithSweep(control, mode, onThemeChange) {
  const theme = resolveTheme(mode);
  const commit = () => onThemeChange(mode);
  if (!control || glassMotionQuery.matches || theme === document.documentElement.dataset.theme) {
    commit();
    return;
  }

  const played = sweepPage({
    ...sweepFrom(control),
    work: Promise.resolve(),
    change: () => flushSync(commit),
  });
  if (!played) commit();
}
