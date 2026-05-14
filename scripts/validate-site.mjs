import { readFileSync } from "node:fs";

const files = ["index.html", "styles.css", "app.js", "README.md"];

for (const file of files) {
  const content = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  if (!content.trim()) {
    throw new Error(`${file} is empty`);
  }
}

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
for (const product of ["Core Engine", "ProfilePilot", "Messaging", "Relationship Memory", "Analytics Studio", "Lead Export"]) {
  if (!app.includes(product)) {
    throw new Error(`Missing LinkedIn extension module: ${product}`);
  }
}

console.log("LinkedIn Extensions hub static build check passed.");
