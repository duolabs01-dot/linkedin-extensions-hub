import { readFileSync } from "node:fs";

const files = ["index.html", "styles.css", "app.js", "README.md"];

for (const file of files) {
  const content = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  if (!content.trim()) {
    throw new Error(`${file} is empty`);
  }
}

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
for (const product of ["CentreConnect", "JobeProperties", "CORTEX", "Where2", "CallCue", "ProfilePilot"]) {
  if (!app.includes(product)) {
    throw new Error(`Missing product: ${product}`);
  }
}

console.log("Product hub static build check passed.");
