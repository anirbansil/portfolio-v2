const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));

  await page.goto("http://localhost:8811/index.html", { waitUntil: "networkidle" });
  await page.evaluate(() => document.getElementById("projects").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollBy(0, 2400));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/tmp/shot-locked-grid.png" });

  // Click first locked card
  const lockedCard = await page.$('.work-card[data-locked="true"]');
  await lockedCard.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "/tmp/shot-locked-gate.png" });

  // Wrong password
  await page.fill("#work-lightbox-password", "wrongpass");
  await page.click('#work-lightbox-form button[type="submit"]');
  await page.waitForTimeout(400);
  await page.screenshot({ path: "/tmp/shot-locked-wrong.png" });

  // Correct password
  await page.fill("#work-lightbox-password", "Anirban9306");
  await page.click('#work-lightbox-form button[type="submit"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: "/tmp/shot-locked-unlocked.png" });

  // Close and reopen to confirm grid thumbnails unblurred
  await page.click("#work-lightbox-close");
  await page.waitForTimeout(300);
  await page.screenshot({ path: "/tmp/shot-locked-grid-after-unlock.png" });

  console.log("errors:", JSON.stringify(errors));
  await browser.close();
})();
