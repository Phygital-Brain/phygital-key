const { chromium } = await import("playwright");
const b = await chromium.launch();
for (const [theme, scheme] of [["dark", "dark"], ["light", "light"]]) {
  const p = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2, colorScheme: scheme });
  await p.goto("file://" + process.cwd() + "/hero.html");
  if (theme === "light") await p.evaluate(() => document.documentElement.classList.add("light"));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  const over = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
  console.log(theme, "page size", over);
  await p.screenshot({ path: `hero-${theme}.png` });
}
await b.close();
