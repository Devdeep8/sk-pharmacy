import { existsSync } from "node:fs";
import { shop } from "./shop.ts";
import { disclosure as d } from "./disclosure.ts";

if (d.sample) {
  console.log(
    "Fictional preview. For public release, replace the records and switch off sample mode.",
  );
  if (process.argv.includes("--live")) process.exitCode = 1;
} else {
  const issues = [];
  const valid = (s) =>
    typeof s === "string" &&
    s.trim() &&
    !/sample|example|^your\b|dummy|placeholder/i.test(s);
  const photo = d.pharmacist.photo;
  if (
    ![
      shop.name,
      shop.address,
      shop.hours,
      d.holder,
      d.pharmacist.name,
      d.pharmacist.registration,
      ...d.licences,
    ].every(valid) ||
    !d.licences.length
  )
    issues.push("Missing or sample licence, premises or pharmacist details");
  if (
    !/^\/[\w-]+\.(png|jpe?g|webp)$/i.test(photo) ||
    !existsSync("public" + photo)
  )
    issues.push("Add the pharmacist photo under public/");
  if (
    !valid(d.publicUrl) ||
    !URL.canParse(d.publicUrl) ||
    !d.publicUrl.startsWith("https://") ||
    /localhost|127\.0\.0\.1/i.test(d.publicUrl)
  )
    issues.push("Add the public HTTPS website URL");
  const today = new Date(Date.now() + 19800000).toISOString().slice(0, 10);
  const age = (Date.parse(today) - Date.parse(d.stockDate)) / 86400000;
  if (
    !/^\d{4}-\d\d-\d\d$/.test(d.stockDate) ||
    !Number.isFinite(age) ||
    new Date(d.stockDate).toISOString().slice(0, 10) !== d.stockDate ||
    age < 0 ||
    age >= 7
  )
    issues.push(
      "Stock date must be within the last seven calendar days in India",
    );
  if (
    !d.inventory.length ||
    d.inventory.some(
      (i) =>
        ![i.name, i.pack, i.category].every(valid) ||
        !Number.isSafeInteger(i.quantity) ||
        i.quantity < 0,
    )
  )
    issues.push("Check stock descriptions, packs and quantities");
  if (issues.length) {
    console.error(issues.join("\n"));
    process.exitCode = 1;
  }
}
