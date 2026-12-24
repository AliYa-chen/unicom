import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createTestServer } from "../scripts/viteTestServer.mjs";
import { usageAmount, formatUsageAmount } from "../src/features/dashboard/domain/amount.js";
import { buildSharedUsage } from "../src/features/dashboard/domain/sharedUsage.js";
import { planNetworkInfo } from "../src/features/dashboard/domain/usage.js";

test("时分和分钟使用同一份原始时长，取整后再拆分小时和余分钟", () => {
  for (const [input, hours, minutes] of [
    [0, 0, 0], [17, 0, 17], [59.6, 1, 0], [60, 1, 0], [733, 12, 13], [750, 12, 30],
  ]) {
    assert.deepEqual(usageAmount("voice", input, "detail", "时分"), { value: hours, unit: "小时", minutes });
    assert.deepEqual(usageAmount("voice", input, "detail", "分钟"), {
      value: hours * 60 + minutes, unit: "分钟",
    });
  }
  assert.equal(usageAmount("voice", null, "detail", "时分"), null);
  assert.equal(usageAmount("sms", Number.NaN), null);
});

test("切换流量单位保留精度、极小值标识和各处原有格式", () => {
  assert.deepEqual(usageAmount("flow", 1536, "detail", "GB"), { value: 1.5, unit: "GB", digits: 2 });
  assert.deepEqual(usageAmount("flow", 1536, "detail", "MB"), { value: 1536, unit: "MB", digits: 2 });
  assert.deepEqual(usageAmount("flow", 1, "detail", "GB"), {
    value: 0.01, unit: "GB", digits: 2, lessThan: true,
  });
  assert.equal(formatUsageAmount("flow", 0.002), "<0.01 MB");
  assert.equal(formatUsageAmount("flow", 0), "0 MB");
  assert.equal(formatUsageAmount("flow", 1024, "card"), "1.00GB");
  assert.equal(formatUsageAmount("flow", 1023.5, "card"), "1023.50MB");
  assert.equal(formatUsageAmount("sms", 0, "card"), "0条");
  assert.equal(formatUsageAmount("voice", null), "—");
});

test("同一成员调序后保留对应的数字，脱敏号码相同时仍有不同的标识", () => {
  const first = { usernumber: "131****0001", use: 15 };
  const second = { usernumber: "132****0002", use: 2 };
  const members = (...rows) => buildSharedUsage({ resources: [null, { viceCardList: rows }] }, "voice").members;
  const before = members(first, second);
  const after = members({ ...second, use: 22 }, first);
  assert.equal(before[0].id, after[1].id);
  assert.equal(before[1].id, after[0].id);
  const duplicate = members(first, { ...second, usernumber: first.usernumber });
  assert.notEqual(duplicate[0].id, duplicate[1].id);
});

test("速率、QCI 保留数值，LTE 和缺失字段不伪造为零", () => {
  assert.deepEqual(planNetworkInfo({ rate_mbps: 500 }, { qci_num: "8", has_limit_service: true }), {
    signedRate: 500, qciLevel: 8, hasLimitService: true,
  });
  assert.equal(planNetworkInfo({ rate_is_lte: true }, { max_net_mbps: 300 }).signedRate, 300);
  assert.equal(planNetworkInfo({ rate_is_lte: true }, null).signedRate, "LTE");
  assert.deepEqual(planNetworkInfo({ rate_mbps: 0 }, { qci_num: "" }), {
    signedRate: null, qciLevel: null, hasLimitService: false,
  });
});

test("语音详情两个计数器在两种单位下都保留，截图和减少动效只输出最终数值", async (t) => {
  const vite = await createTestServer(t);
  const { AppProviders } = await vite.ssrLoadModule("/src/store/AppProviders.jsx");
  const { NumberMotion, RollingClock } = await vite.ssrLoadModule("/src/components/appearance/RollingNumber.jsx");
  const { default: Amount } = await vite.ssrLoadModule("/src/features/dashboard/components/UsageAmount.jsx");
  const { elapsedTimeParts } = await vite.ssrLoadModule("/src/features/speed-test/domain/speedMetrics.js");
  const render = (element, paused = false) => renderToStaticMarkup(
    createElement(AppProviders, null, createElement(NumberMotion, { paused }, element)),
  );
  const voice = (unit) => createElement(Amount, { kind: "voice", amount: 733, mode: "detail", unit });
  const reels = (markup) => [...markup.matchAll(/class="t-reel">([^<]+)</g)].map((match) => match[1]);
  const plain = (markup) => markup.replace(/<[^>]+>/g, "");
  const minutes = render(voice("分钟"));
  assert.deepEqual(reels(minutes), ["733", "0"]);
  assert.match(minutes, /<span hidden=""/);
  const time = render(voice("时分"));
  assert.deepEqual(reels(time), ["12", "13"]);
  assert.doesNotMatch(time, /<span hidden=""/);
  const captured = render(voice("时分"), true);
  assert.doesNotMatch(captured, /t-reel/);
  assert.equal(plain(captured), "12 小时 13 分");
  const clock = (ms) => createElement(RollingClock, elapsedTimeParts(ms));
  assert.deepEqual(reels(render(clock(59_999))), ["00", "59"]);
  assert.equal(plain(render(clock(60_000), true)), "01:00");
  const previous = globalThis.matchMedia;
  t.after(() => {
    if (previous) globalThis.matchMedia = previous;
    else delete globalThis.matchMedia;
  });
  globalThis.matchMedia = (query) => ({ matches: query.includes("prefers-reduced-motion") });
  assert.equal(render(voice("时分")), captured);
});
