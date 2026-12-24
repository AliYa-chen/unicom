// OCS reports flow in MB and talk time in minutes. Round once, before
// splitting hours from minutes, so 59.6 minutes becomes 1 hour and 0 minutes.
export function usageAmount(kind, amount, mode = "shared", unit) {
  if (!Number.isFinite(amount)) return null;
  if (kind === "voice") {
    const minutes = Math.round(amount);
    return unit === "时分"
      ? { value: Math.floor(minutes / 60), unit: "小时", minutes: minutes % 60 }
      : { value: minutes, unit: "分钟" };
  }
  if (kind === "sms") return { value: Math.round(amount), unit: "条" };

  const displayUnit = unit ?? (amount >= 1024 ? "GB" : "MB");
  const converted = displayUnit === "GB" ? amount / 1024 : amount;
  if (mode !== "card" && converted > 0 && converted < 0.01) {
    return { value: 0.01, digits: 2, unit: displayUnit, lessThan: true };
  }
  // Preserve the cards' fixed decimals and the shorter MB labels in shared rows.
  const value = mode === "detail" ? converted : Number(converted.toFixed(2));
  const trim = mode === "shared" && displayUnit === "MB";
  const digits = trim ? (String(value).split(".")[1]?.length ?? 0) : 2;
  return { value, digits, unit: displayUnit };
}

export function formatUsageAmount(kind, amount, mode = "shared") {
  const part = usageAmount(kind, amount, mode);
  if (!part) return "—";
  const number = part.value.toFixed(part.digits ?? 0);
  return `${part.lessThan ? "<" : ""}${number}${mode === "card" ? "" : " "}${part.unit}`;
}
