import { RollingNumber } from "@/components/appearance/RollingNumber.jsx";
import { usageAmount } from "@/features/dashboard/domain/amount";

export default function UsageAmount({ kind, amount, mode = "shared", unit }) {
  const part = usageAmount(kind, amount, mode, unit);
  if (!part) return "—";
  const detail = mode === "detail";
  const unitClass = detail ? "text-xs font-medium" : undefined;
  return (
    <span className="tabular-nums">
      {part.lessThan && "<"}
      <RollingNumber value={part.value} digits={part.digits} group={detail && kind === "flow"} />
      {mode !== "card" && " "}
      <span className={unitClass}>{part.unit}</span>
      {detail && kind === "voice" && (
        // Keep both reels mounted so even 17 minutes → 0 hours 17 minutes
        // has a previous number for each column. Only the active units are read.
        <span hidden={part.minutes === undefined}>
          {" "}<RollingNumber value={part.minutes ?? 0} /> <span className={unitClass}>分</span>
        </span>
      )}
    </span>
  );
}
