import { importContent } from "./import-content";

async function main() {
  await importContent();
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
