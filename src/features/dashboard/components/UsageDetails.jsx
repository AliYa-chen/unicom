import { useState } from "react";
import { X } from "lucide-react";
import { RollingNumber } from "@/components/appearance/RollingNumber.jsx";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import UsageAmount from "@/features/dashboard/components/UsageAmount.jsx";
import { USAGE_KINDS } from "@/features/dashboard/config/usageKinds";

export default function UsageDetails({ card }) {
  const { icon: Icon, label, units } = USAGE_KINDS[card.kind];
  const title = card.kind === "flow" ? "流量包" : label;
  const { used, total, remain } = card.amounts;
  const [unit, setUnit] = useState(() =>
    card.kind === "flow" && Math.max(used, total, remain) < 1024 ? "MB" : units[0],
  );
  const display = { kind: card.kind, mode: "detail", unit };
  const description = card.kind === "flow"
    ? card.badges.map(({ text }) => text).join(" · ")
    : card.percent === null ? "暂无用量占比" : (
      <>剩余 <RollingNumber value={Number((100 - card.percent).toFixed(2))} digits={2} />%</>
    );

  return (
    <GlassPopover>
      <GlassPopoverTrigger
        aria-label={`查看${title}详情${card.kind === "flow" ? `：${card.title}` : ""}`}
        title={`查看${title}详情`}
        className="w-12 !px-0"
      >
        <Icon aria-hidden="true" />
      </GlassPopoverTrigger>
      <GlassPopoverContent over="edge" align="end" className="usage-details">
        <div className="usage-details__body">
          <div className="flex items-start justify-between gap-2">
            <GlassPopoverTitle className="min-w-0 self-center [overflow-wrap:anywhere]">
              {card.kind === "flow" ? card.title : `${label}详情`}
            </GlassPopoverTitle>
            <GlassPopoverClose aria-label={`关闭${title}详情`} className="w-10 !px-0">
              <X aria-hidden="true" />
            </GlassPopoverClose>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1">
            <GlassPopoverDescription className="!mt-0">
              {description}
            </GlassPopoverDescription>
            {units.length > 1 && (
              <GlassTabs
                aria-label={card.kind === "flow" ? "流量单位" : "通话时长单位"}
                options={units.map((value) => ({ value, label: value }))}
                size="sm"
                value={unit}
                onValueChange={setUnit}
              />
            )}
          </div>
          <dl className="grid gap-2 rounded-2xl bg-zinc-100/90 p-3 text-sm dark:bg-zinc-800/90">
            <div className="flex items-center justify-between gap-2 font-semibold">
              <dt>已用</dt>
              <dd><UsageAmount {...display} amount={used} /></dd>
            </div>
            {!card.unlimited && (
              <div className="flex items-center justify-between gap-2">
                <dt>剩余</dt>
                <dd><UsageAmount {...display} amount={remain} /></dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <dt>总量</dt>
              <dd>{card.unlimited ? "无限量" : <UsageAmount {...display} amount={total} />}</dd>
            </div>
          </dl>
        </div>
      </GlassPopoverContent>
    </GlassPopover>
  );
}
