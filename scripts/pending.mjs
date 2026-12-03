// Lists every piece of content still marked pending("…") in src/content, with its location.
// Usage: npm run pending
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = "src/content";
let count = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "types.ts")) {
  const lines = readFileSync(join(dir, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/pending\(\s*"([^"]+)"/g)) {
      count++;
      console.log(`${join(dir, file)}:${i + 1}  ${m[1]}`);
    }
  });
}
const profile = readFileSync(join(dir, "profile.ts"), "utf8");
if (/email:\s*null/.test(profile)) { count++; console.log(`${dir}/profile.ts  email is not set`); }
console.log(count ? `\n${count} item(s) still to supply. They are hidden on the live site.` : "Nothing pending.");
