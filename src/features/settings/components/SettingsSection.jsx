import { useId } from "react";
import { GlassCard } from "@/components/liquid-glass/glass-card";

export default function SettingsSection({ title, aside, children }) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId}>
      <GlassCard surface="clear" className="p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 id={headingId} className="text-sm font-semibold">{title}</h3>
          {aside}
        </div>
        {children}
      </GlassCard>
    </section>
  );
}
