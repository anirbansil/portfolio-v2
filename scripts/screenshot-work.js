const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto("http://localhost:8811/index.html", { waitUntil: "networkidle" });
  await page.evaluate(() => document.getElementById("projects").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollBy(0, 1650));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/tmp/shot-work-grid3.png" });
  await page.evaluate(() => window.scrollBy(0, 750));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/tmp/shot-work-grid4.png" });

  const cards = await page.$$(".work-card");
  console.log("total cards:", cards.length);
  await cards[cards.length - 1].click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "/tmp/shot-work-lastcard.png" });

  await browser.close();
})();
