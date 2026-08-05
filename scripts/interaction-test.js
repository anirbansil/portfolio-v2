const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });

  await page.goto("http://localhost:8811/index.html", { waitUntil: "networkidle" });
  await page.click("#menu-toggle");
  await page.waitForTimeout(300);
  const menuVisible = await page.isVisible("#mobile-menu nav");
  await page.screenshot({ path: "/tmp/shot-mobile-menu-open.png" });

  // check resume link resolves
  const resumeStatus = await page.evaluate(async () => {
    const res = await fetch("resume-anirban-sil.pdf");
    return res.status;
  });

  console.log(JSON.stringify({ menuVisible, resumeStatus, errors }, null, 2));
  await browser.close();
})();
