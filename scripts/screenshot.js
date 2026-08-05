const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:8811/index.html", { waitUntil: "networkidle" });
  await page.screenshot({ path: "/tmp/shot-desktop-top.png" });

  const ids = ["about", "skills", "experience", "projects", "contact"];
  for (const id of ids) {
    await page.evaluate((sel) => document.getElementById(sel).scrollIntoView({ block: "start" }), id);
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `/tmp/shot-desktop-${id}.png` });
  }

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto("http://localhost:8811/index.html", { waitUntil: "networkidle" });
  await mobile.screenshot({ path: "/tmp/shot-mobile-top.png" });

  await browser.close();
})();
