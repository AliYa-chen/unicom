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
