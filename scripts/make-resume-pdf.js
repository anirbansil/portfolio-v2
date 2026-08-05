const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" });
  const page = await browser.newPage();
  const filePath = "file://" + path.resolve(__dirname, "../resume.html");
  await page.goto(filePath, { waitUntil: "networkidle" });
  await page.pdf({
    path: path.resolve(__dirname, "../resume-anirban-sil.pdf"),
    format: "A4",
    printBackground: true,
    margin: { top: "0", bottom: "0", left: "0", right: "0" },
  });
  await browser.close();
  console.log("PDF written.");
})();
