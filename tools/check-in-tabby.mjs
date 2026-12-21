// Drives a running Tabby (started with --remote-debugging-port) to check the
// plugin: is it loaded, is the addon active, and what does Persian output look like.
// Usage: node tools/check-in-tabby.mjs <playwright-core path> <port> <screenshot.png>
import { pathToFileURL } from "node:url";

const [pwPath, port = "9333", shot = "tabby.png"] = process.argv.slice(2);
const { chromium } = await import(pathToFileURL(pwPath).href);

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const page = browser.contexts().flatMap((c) => c.pages()).find((p) => !p.url().startsWith("devtools"));
if (!page) throw new Error("no Tabby window found");

const logs = [];
page.on("console", (m) => logs.push(`[${m.type()}] ${m.text()}`));

if (!(await page.locator(".xterm").count())) await page.keyboard.press("Control+Shift+T");
await page.waitForSelector(".xterm", { timeout: 30000 });
await page.waitForTimeout(3000);

const info = await page.evaluate(() => {
  const mods = (window.pluginModules ?? []).map((m) => (m.ngModule || m).pluginName).filter(Boolean);
  return { plugins: mods };
});
console.log("plugins:", JSON.stringify(info.plugins));

// Type a command with Persian text into the shell of the active tab.
await page.click(".xterm");
const cmd = process.env.CMD ?? "echo 'سلام دنیا، این یک تست است: C:\\Users\\test\\file.txt'";
await page.keyboard.insertText(cmd);
await page.keyboard.press("Enter");
await page.waitForTimeout(2500);
await page.screenshot({ path: shot });

console.log(logs.filter((l) => /bidi|error/i.test(l)).slice(0, 20).join("\n"));
await browser.close();
