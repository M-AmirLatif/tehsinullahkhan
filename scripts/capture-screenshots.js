const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const CHROME_PATH = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const ARTIFACT_DIR = "C:\\Users\\user\\.gemini\\antigravity\\brain\\953f6984-ec9d-4897-8776-e440f4c53663\\screenshots";

fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

async function main() {
  console.log("Launching Chrome at:", CHROME_PATH);
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-web-security"],
  });

  const viewports = [
    { name: "mobile_390", width: 390, height: 844 },
    { name: "tablet_768", width: 768, height: 1024 },
    { name: "desktop_1440", width: 1440, height: 900 },
  ];

  const page = await browser.newPage();

  // 1. Capture Homepage
  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1000));
    const outPath = path.join(ARTIFACT_DIR, `homepage_${vp.name}.png`);
    await page.screenshot({ path: outPath, fullPage: false });
    console.log(`Saved: homepage_${vp.name}.png`);
  }

  // 2. Capture Article Detail Page
  const articleUrl = "http://localhost:3000/articles/artemis-mission-earth-terminator-and-atmospheric-layers";
  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto(articleUrl, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1000));
    const outPath = path.join(ARTIFACT_DIR, `article_${vp.name}.png`);
    await page.screenshot({ path: outPath, fullPage: false });
    console.log(`Saved: article_${vp.name}.png`);
  }

  // 3. Admin Login & Capture Admin Editor
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/admin/login", { waitUntil: "networkidle0" });
  await page.type('input[type="email"]', "admin@tehsinkhan.pk");
  await page.type('input[type="password"]', "TehsinAdmin2026!Science");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle0" }),
    page.click('button[type="submit"]'),
  ]);
  console.log("Logged in to admin!");

  // Now capture admin dashboard & editor at the 3 viewports
  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto("http://localhost:3000/admin/articles/new", { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1000));
    const outPath = path.join(ARTIFACT_DIR, `admin_editor_${vp.name}.png`);
    await page.screenshot({ path: outPath, fullPage: false });
    console.log(`Saved: admin_editor_${vp.name}.png`);
  }

  await browser.close();
  console.log("All screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});
