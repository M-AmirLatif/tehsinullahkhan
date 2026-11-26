import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";
import { SignJWT } from "jose";

const CHROME_PATH = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const ARTIFACT_DIR = "C:\\Users\\user\\.gemini\\antigravity\\brain\\953f6984-ec9d-4897-8776-e440f4c53663\\screenshots";
const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || "tehsin_super_secret_jwt_key_2026_astronomy_deep_space_auth_token_32chars"
);

fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

async function run() {
  console.log("Launching Chrome for screenshots...");
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const page = await browser.newPage();

  // Create valid admin session token and set cookie
  const token = await new SignJWT({
    userId: "admin_verified",
    email: "admin@tehsinkhan.pk",
    name: "تحسین اللہ خان",
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);

  await page.setCookie({
    name: "tehsin_admin_session",
    value: token,
    domain: "localhost",
    path: "/",
    httpOnly: true,
  });

  const breakpoints = [
    { name: "390px", width: 390, height: 844 },
    { name: "768px", width: 768, height: 1024 },
    { name: "1440px", width: 1440, height: 900 },
  ];

  // 1. Capture Homepage
  for (const bp of breakpoints) {
    await page.setViewport({ width: bp.width, height: bp.height, deviceScaleFactor: 1 });
    await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 15000 });
    await new Promise((r) => setTimeout(r, 1200));
    const file = path.join(ARTIFACT_DIR, `homepage_${bp.name}.png`);
    await page.screenshot({ path: file, fullPage: false });
    console.log(`Saved: ${file}`);
  }

  // 2. Capture Article Detail
  for (const bp of breakpoints) {
    await page.setViewport({ width: bp.width, height: bp.height, deviceScaleFactor: 1 });
    await page.goto("http://localhost:3000/articles/artemis-mission-earth-terminator-and-atmospheric-layers", {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });
    await new Promise((r) => setTimeout(r, 1200));
    const file = path.join(ARTIFACT_DIR, `article_${bp.name}.png`);
    await page.screenshot({ path: file, fullPage: false });
    console.log(`Saved: ${file}`);
  }

  // 3. Capture Admin Editor
  for (const bp of breakpoints) {
    await page.setViewport({ width: bp.width, height: bp.height, deviceScaleFactor: 1 });
    await page.goto("http://localhost:3000/admin/articles/new", {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });
    await new Promise((r) => setTimeout(r, 1200));
    const file = path.join(ARTIFACT_DIR, `admin_editor_${bp.name}.png`);
    await page.screenshot({ path: file, fullPage: false });
    console.log(`Saved: ${file}`);
  }

  // 4. Capture Admin Dashboard (Desktop)
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/admin", {
    waitUntil: "domcontentloaded",
    timeout: 15000,
  });
  await new Promise((r) => setTimeout(r, 1200));
  const dashFile = path.join(ARTIFACT_DIR, "admin_dashboard_1440px.png");
  await page.screenshot({ path: dashFile, fullPage: false });
  console.log(`Saved: ${dashFile}`);

  await browser.close();
  console.log("All screenshots successfully captured!");
}

run().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});
