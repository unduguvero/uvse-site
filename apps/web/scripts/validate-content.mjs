import { existsSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";

const root = process.cwd();
const appDir = resolve(root, "app");
const contentDir = resolve(root, "content");
const site = readJson("site.json");
const capabilities = readJson("capabilities.json");
const downloads = readJson("downloads.json");
const faqs = readJson("faqs.json");
const communities = existsSync(resolve(contentDir, "communities.json")) ? readJson("communities.json") : [];
const errors = [];
const availabilityValues = new Set(["available", "limited", "planned"]);
const editorialValues = new Set(["draft", "needs-verification", "approved"]);

function readJson(name) {
  return JSON.parse(readFileSync(resolve(contentDir, name), "utf8"));
}

function requireValue(value, description) {
  if (typeof value !== "string" || !value.trim()) errors.push(`Missing ${description}`);
}

function uniqueBy(records, field, description) {
  const values = records.map((record) => record[field]);
  if (values.some((value) => !value) || new Set(values).size !== values.length) errors.push(`${description} must be present and unique`);
}

function routeExists(route) {
  const pathname = route.split(/[?#]/, 1)[0];
  if (!pathname.startsWith("/") || pathname.startsWith("//")) return false;
  if (pathname === "/") return existsSync(resolve(appDir, "page.tsx"));
  const direct = resolve(appDir, pathname.slice(1), "page.tsx");
  if (direct.startsWith(appDir + sep) && existsSync(direct)) return true;
  if (pathname.startsWith("/capabilities/") && existsSync(resolve(appDir, "capabilities/[slug]/page.tsx"))) return true;
  if (pathname.startsWith("/communities/") && existsSync(resolve(appDir, "communities/[slug]/page.tsx"))) return true;
  return false;
}

if (!Array.isArray(capabilities) || capabilities.length === 0) errors.push("Capability catalog must be a non-empty array");
if (!Array.isArray(downloads) || downloads.length === 0) errors.push("Download catalog must be a non-empty array");
if (!Array.isArray(faqs) || faqs.length === 0) errors.push("FAQ content must be a non-empty array");
uniqueBy(capabilities, "id", "Capability IDs");
uniqueBy(capabilities, "slug", "Capability slugs");

const capabilityIds = new Set(capabilities.map((item) => item.id));
for (const item of capabilities) {
  for (const field of ["id", "slug", "family", "title", "summary", "benefit", "audience", "platform", "availabilityNote", "detailPage", "sourceReference", "cta"]) {
    requireValue(item[field], `capability ${item.id ?? "(unknown)"} ${field}`);
  }
  if (!Array.isArray(item.roles) || item.roles.length === 0) errors.push(`Capability ${item.id} needs role/audience entries`);
  if (!Array.isArray(item.related) || item.related.some((id) => !capabilityIds.has(id) || id === item.id)) errors.push(`Capability ${item.id} has an invalid related reference`);
  if (!routeExists(item.detailPage) || item.detailPage !== `/capabilities/${item.slug}`) errors.push(`Capability ${item.id} has an invalid detail page`);
  if (!routeExists(item.cta)) errors.push(`Capability ${item.id} CTA route does not resolve`);
  if (!editorialValues.has(item.editorialStatus)) errors.push(`Capability ${item.id} has an invalid editorial status`);
  if (item.availability !== null && !availabilityValues.has(item.availability)) errors.push(`Capability ${item.id} has an invalid public availability value`);
  if (item.availability === null && item.editorialStatus === "approved") errors.push(`Approved capability ${item.id} needs a public availability state`);
  if (item.availability !== null && item.editorialStatus !== "approved" && item.availability !== "planned") errors.push(`Capability ${item.id} cannot advertise availability before editorial approval`);
  const citedPath = item.sourceReference?.split(";").at(-1)?.trim() ?? "";
  const evidencePath = citedPath.startsWith("apps/web/") ? citedPath.slice("apps/web/".length) : "";
  if (!evidencePath || !existsSync(resolve(root, evidencePath))) errors.push(`Capability ${item.id} must reference its internal evidence record`);
  if (!Array.isArray(item.scope) || item.scope.length === 0) errors.push(`Capability ${item.id} needs scope entries`);
  else {
    uniqueBy(item.scope, "id", `Scope IDs for ${item.id}`);
    for (const scope of item.scope) {
      requireValue(scope.label, `scope item in ${item.id}`);
      if (typeof scope.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(scope.id)) errors.push(`Scope item in ${item.id} needs a stable lowercase anchor ID`);
      if (!editorialValues.has(scope.editorialStatus)) errors.push(`Scope item ${scope.id} has an invalid editorial status`);
      if (scope.availability !== null && !availabilityValues.has(scope.availability)) errors.push(`Scope item ${scope.id} has an invalid public availability value`);
      if (scope.availability === null && scope.editorialStatus === "approved") errors.push(`Approved scope item ${scope.id} needs an availability state`);
      if (scope.availability !== item.availability) errors.push(`Scope item ${scope.id} must inherit its family's current availability`);
    }
  }
}

for (const item of downloads) {
  for (const field of ["id", "name", "audience", "platform", "message"]) requireValue(item[field], `download ${item.id ?? "(unknown)"} ${field}`);
  if (typeof item.available !== "boolean") errors.push(`Download ${item.id} needs an explicit availability value`);
  if (item.available) {
    try {
      if (new URL(item.url).protocol !== "https:") errors.push(`Download ${item.id} URL must use HTTPS`);
    } catch {
      errors.push(`Available download ${item.id} needs an approved HTTPS URL`);
    }
  } else if (item.url !== null) errors.push(`Unavailable download ${item.id} must not expose a destination`);
}

for (const faq of faqs) {
  requireValue(faq.question, "FAQ question");
  requireValue(faq.answer, "FAQ answer");
}
for (const community of communities) {
  for (const field of ["slug", "name", "relationship", "image", "imageAlt", "participation"]) requireValue(community[field], `community ${community.slug ?? "(unknown)"} ${field}`);
  if (!existsSync(resolve(root, "public", community.image.replace(/^\//, "")))) errors.push(`Community image is missing for ${community.slug}`);
}
for (const item of site.navigation ?? []) {
  if (!routeExists(item.href)) errors.push(`Navigation route does not resolve: ${item.href}`);
}

const publication = site.publication ?? {};
const publicBuild = process.env.SITE_PUBLISHABLE === "true";
if (publicBuild) {
  for (const field of ["indexingEnabled", "operatorDetailsApproved", "legalContentApproved", "capabilityStatusesApproved", "redirectsReviewed"]) {
    if (publication[field] !== true) errors.push(`Public build requires site publication approval: ${field}`);
  }
  for (const item of capabilities) {
    if (item.editorialStatus !== "approved" || !availabilityValues.has(item.availability)) errors.push(`Public build requires an approved release status for ${item.id}`);
    if (item.scope.some((scope) => scope.editorialStatus !== "approved" || !availabilityValues.has(scope.availability))) errors.push(`Public build requires approved detail statuses for ${item.id}`);
  }
}

if (process.env.MARKETING_FORMS_ENABLED === "true") {
  for (const key of ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "MARKETING_TO_EMAIL"]) {
    if (!process.env[key]?.trim()) errors.push(`Marketing forms require server-side ${key}`);
  }
  for (const key of ["MARKETING_PRIVACY_APPROVED", "MARKETING_OPERATOR_APPROVED"]) if (process.env[key] !== "true") errors.push(`Marketing forms require approved ${key}=true`);
  if (!publicBuild) errors.push("Marketing forms cannot be enabled while the site is non-publishable");
}

if (errors.length) {
  console.error("Content validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validated ${capabilities.length} capability families, ${downloads.length} app records, ${communities.length} communities, FAQs and internal routes.`);
