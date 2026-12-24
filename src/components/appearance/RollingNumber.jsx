import { createContext, memo, useContext } from "react";
import { GlassCounter } from "@/components/liquid-glass/glass-counter";
import { useAppSettings } from "@/store/AppProviders.jsx";

const MotionEnabled = createContext(true);
const NUMBER_CLASS = "inline-flex h-[1.2em] items-center leading-[1.2] tabular-nums [&_[aria-hidden]]:select-none";

// Unmount any moving drums immediately for reduced motion, hidden pages and
// screenshot capture. The plain number occupies the same space as the reel.
export function NumberMotion({ paused = false, children }) {
  const { motionDisabled } = useAppSettings();
  return <MotionEnabled value={!paused && !motionDisabled}>{children}</MotionEnabled>;
}

export function useNumberMotion() {
  return useContext(MotionEnabled);
}

export const RollingNumber = memo(function RollingNumber({
  value, digits = 0, minDigits = 1, group = false, follow = true,
}) {
  const enabled = useNumberMotion();
  if (!Number.isFinite(value)) return "—";
  const format = {
    useGrouping: group,
    minimumIntegerDigits: minDigits,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  };
  if (!enabled) {
    return <span className={NUMBER_CLASS}>{new Intl.NumberFormat("zh-CN", format).format(value)}</span>;
  }
  return (
    <GlassCounter
      value={value}
      locales="zh-CN"
      format={format}
      follow={follow}
      className={NUMBER_CLASS}
    />
  );
});

// Always advance a clock, including the rollover from 59 to 00.
export function RollingClock({ hours, minutes, seconds }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {hours !== undefined && <><RollingNumber value={hours} minDigits={2} follow={false} />:</>}
      <RollingNumber value={minutes} minDigits={2} follow={false} />:<RollingNumber value={seconds} minDigits={2} follow={false} />
    </span>
  );
}
