import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { prerender } from "react-dom/static";
import { createTestServer } from "../scripts/viteTestServer.mjs";
import { APP_TABS, DEFAULT_APP_TAB } from "../src/config/appNavigation.js";

async function render(vite, path, props) {
  const { default: Component } = await vite.ssrLoadModule(path);
  const { prelude } = await prerender(createElement(Component, props));
  return new globalThis.Response(prelude).text();
}

test("主导航与实际页面一一关联，首次加载只有余量页可见", async (t) => {
  const vite = await createTestServer(t);
  const html = await render(vite, "/src/App.jsx");
  assert.match(html, /<div\b(?=[^>]*aria-label="主导航")[^>]*role="tablist"/);
  const tabs = html.match(/<button\b[^>]*role="tab"[^>]*>.*?<\/button>/g);
  const panels = html.match(/<div\b[^>]*role="tabpanel"[^>]*>/g);
  assert.equal(tabs.length, APP_TABS.length);
  assert.equal(panels.length, tabs.length);
  for (const [index, { value, label }] of APP_TABS.entries()) {
    const tab = tabs[index];
    const id = tab.match(/\bid="([^"]+)"/)[1];
    // UI SDK adds aria-controls after the panels mount in the browser.
    const panel = panels.find((element) => element.includes(`aria-labelledby="${id}"`));
    const selected = value === DEFAULT_APP_TAB;
    assert.ok(tab.includes(label));
    assert.ok(tab.includes(`aria-selected="${selected}"`));
    assert.ok(tab.includes(`tabindex="${selected ? 0 : -1}"`));
    assert.ok(panel, label);
    assert.equal(panel.includes(" hidden="), !selected);
  }
  assert.match(html, /登录后查看套餐余量/);
  assert.doesNotMatch(html, /打开测速设置|每 30 秒自动刷新/);
});

test("共享入口与套餐状态共用卡片背景，卡数是标签，速率和 QCI 仍可滚动", async (t) => {
  const vite = await createTestServer(t);
  const path = "/src/features/dashboard/components/StatusSummary.jsx";
  const props = { currentAccountLabel: "131****1001", statusText: "已刷新", signedRate: 1000, qciLevel: 9 };
  const html = await render(vite, path, { ...props, sharedUsage: { cardCount: 5 } });
  const tile = html.match(/<div\b[^>]*data-slot="accordion-item"[^>]*>/)[0];
  assert.match(tile, /--glass-accordion-tint:0%/);
  assert.match(tile, /--glass-accordion-blur:0px/);
  assert.match(tile, /!px-0\b/);
  const trigger = html.match(/<button\b[^>]*data-slot="accordion-trigger"[^>]*>.*?<\/button>/s)[0];
  assert.match(trigger, /aria-expanded="false"/);
  assert.match(trigger, /!rounded-full\b/);
  assert.ok(trigger.includes(props.currentAccountLabel));
  assert.match(trigger.replaceAll("<!-- -->", ""), />5 张卡共享<\//);
  assert.deepEqual(html.match(/class="t-reel">[^<]+/g), ['class="t-reel">1000', 'class="t-reel">9']);

  const single = await render(vite, path, props);
  assert.ok(single.includes(props.currentAccountLabel));
  assert.doesNotMatch(single, /张卡共享|data-slot="accordion-trigger"/);
});

test("登录、隐私和测速设置通过对话框组件提供有名称的关闭操作", async (t) => {
  const vite = await createTestServer(t);
  for (const [path, label] of [
    ["auth/components/LoginDialog", "关闭登录窗口"],
    ["privacy/components/PrivacyModal", "关闭"],
    ["speed-test/components/SpeedSettingsDialog", "关闭测速设置"],
  ]) {
    const html = await render(vite, `/src/features/${path}.jsx`, { open: true, canClose: true });
    assert.match(html, /role="dialog"/, path);
    const buttons = html.match(/<button\b[^>]*data-slot="dialog-close"[^>]*>/g);
    assert.ok(buttons?.some((button) => button.includes(`aria-label="${label}"`)), path);
  }
});

test("测速设置的地址和添加表单默认收起，编辑框和滚动数字使用同一个线程数", async (t) => {
  const vite = await createTestServer(t);
  const html = await render(vite, "/src/features/speed-test/components/SpeedSettingsDialog.jsx", {
    open: true,
    threadCount: 24,
  });
  const triggers = html.match(/<button\b[^>]*data-slot="accordion-trigger"[^>]*>.*?<\/button>/gs);
  assert.equal(triggers.length, 2);
  assert.ok(triggers.every((button) => button.includes('aria-expanded="false"')));
  assert.match(triggers[0], /查看当前文件地址/);
  assert.match(triggers[1], /添加节点/);
  assert.doesNotMatch(html, /id="custom-speed-name"/);
  assert.match(html, /<input\b(?=[^>]*aria-label="测速线程数")(?=[^>]*type="number")[^>]*value="24"/);
  assert.deepEqual(html.match(/class="t-reel">[^<]+/g), ['class="t-reel">24']);
});
