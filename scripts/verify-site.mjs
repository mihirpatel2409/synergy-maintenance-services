/**
 * Post-restructure smoke check. Fetches the running site and asserts the
 * content requirements. Run with the server up: `node scripts/verify-site.mjs`
 */
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const get = async (path) => (await fetch(BASE + path)).text();
const stripScripts = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "");
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
const text = (html) =>
  decode(stripScripts(html).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ");

let failures = 0;
const check = (label, cond) => {
  if (!cond) failures += 1;
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}`);
};
const head = (label) => console.log(`\n=== ${label} ===`);

const home = await get("/");
const homeBody = stripScripts(home);
const homeText = text(home);

head("1. HOMEPAGE IS THE FORMER ABOUT CONTENT");
const h1s = home.match(/<h1[\s\S]*?<\/h1>/g) ?? [];
check("exactly one h1", h1s.length === 1);
console.log("      h1:", h1s[0]?.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim());
check("about hero copy", homeText.includes("Maintenance Services"));
check("hubs section (Adelaide head office / Auckland hub)", homeText.includes("Auckland hub"));
check("story section (Who we are)", homeText.includes("Who we are"));
check("timeline section (How we got here)", homeText.includes("How we got here"));
check("mission + vision", homeText.includes("Mission") && homeText.includes("Vision"));
check("no Home > About breadcrumb", !home.includes("Breadcrumb"));
check("services section (What We Do)", homeText.includes("What We Do"));
check("industries section", homeText.includes("Sectors where the standard"));
check("equipment section", homeText.includes("Plant & Equipment"));
check("equipment names the Nilfisk", homeText.includes("Nilfisk CS7000 Hybrid"));
check("why synergy section", homeText.includes("Why Synergy"));
check("certifications section", homeText.includes("Certified, insured and audit-ready"));
check("contact section", homeText.includes("Book a site walkthrough"));

head("2. SEO");
const title = decode((home.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? "");
const canonical = (home.match(/<link rel="canonical" href="([^"]*)"/) ?? [])[1];
console.log("      title    :", title);
console.log("      desc     :", (home.match(/name="description" content="([^"]*)"/) ?? [])[1]);
console.log("      canonical:", canonical);
check(
  "title is the requested homepage title",
  title === "Synergy Maintenance Services | Commercial & Industrial Cleaning",
);
check("canonical points at the root URL", /^https:\/\/www\.synergyms\.com\.au\/?$/.test(canonical ?? ""));
check("og:title present", home.includes('property="og:title"'));

head("3. ADDRESS");
for (const [label, html] of [
  ["homepage", homeBody],
  ["/contact", stripScripts(await get("/contact"))],
  ["/services", stripScripts(await get("/services"))],
  ["/careers", stripScripts(await get("/careers"))],
]) {
  check(`${label}: 1 Raymond Avenue, North Plympton SA 5037`,
    html.includes("1 Raymond Avenue") && html.includes("North Plympton SA 5037"));
  check(`${label}: no old placeholder address`, !html.includes("Placeholder Street"));
}
check("JSON-LD postal address", home.includes('"streetAddress":"1 Raymond Avenue"'));

head("4. LINKEDIN");
const liHrefs = [
  ...new Set((homeBody.match(/href="(https:\/\/www\.linkedin\.com[^"]*)"/g) ?? [])
    .map((m) => m.slice(6, -1))),
];
console.log("      hrefs:", liHrefs.join(" | "));
check("single verified company URL", liHrefs.length === 1 &&
  liHrefs[0] === "https://www.linkedin.com/company/synergy-maintenance-service/");
const liAnchors = homeBody.match(/<a[^>]*linkedin\.com[^>]*>/g) ?? [];
check("every LinkedIn anchor opens in a new tab",
  liAnchors.length > 0 && liAnchors.every((a) => a.includes('target="_blank"')));
check("every LinkedIn anchor has rel=noopener noreferrer",
  liAnchors.every((a) => a.includes('rel="noopener noreferrer"')));
check("JSON-LD sameAs includes LinkedIn", home.includes('"sameAs":["https://www.linkedin.com/company/synergy-maintenance-service/"'));

head("5. SERVICES ADDED / REMOVED");
const servicesPage = text(await get("/services"));
check("Hot Pressure Washing listed", servicesPage.includes("Hot Pressure Washing"));
check("Industrial Sweeping and Scrubbing listed", servicesPage.includes("Industrial Sweeping and Scrubbing"));
check("High Rise Cleaning gone", !servicesPage.includes("High Rise Cleaning"));
check("no 'Glass Cleaning' service", !servicesPage.includes("Glass Cleaning"));
check("no 'Sanitising' service", !/Sanitis(ing|ation)/.test(servicesPage));
check("Facility Management still routable", servicesPage.includes("Facility Management"));

head("6. WHAT WE DO EXCLUSIONS");
const whatWeDo = homeBody.slice(homeBody.indexOf("What We Do"), homeBody.indexOf("Sectors where the standard"));
check("Facility Management not in What We Do", !whatWeDo.includes("Facility Management"));
check("High Rise Cleaning not in What We Do", !whatWeDo.includes("High Rise"));
check("Hot Pressure Washing in What We Do", whatWeDo.includes("Hot Pressure Washing"));
check("Industrial Sweeping and Scrubbing in What We Do", whatWeDo.includes("Industrial Sweeping and Scrubbing"));

head("7. INDUSTRIES");
const industriesPage = text(await get("/industries"));
check("Government industry removed", !industriesPage.includes("Government"));
check("Healthcare retained", industriesPage.includes("Healthcare"));
check("Transport retained", industriesPage.includes("Transport"));
check("no Government reference anywhere on the homepage", !homeText.includes("Government"));
check("no Government industry link", !homeBody.includes("/industries/government"));
check("no Government service on /services", !servicesPage.includes("Government"));

head("8. WHY SYNERGY / ISO");
check("ISO Ready removed sitewide on homepage", !/ISO[- ]Ready/i.test(homeText));
check("no ISO 9001/14001/45001 claims", !/ISO 9001|14001|45001/.test(homeText));

head("9. FACILITY MANAGEMENT WORDING");
check("no 'Filter Management'", !/Filt(er)? Management/i.test(homeText + servicesPage));
check("'Facility Management' spelled correctly where used", servicesPage.includes("Facility Management"));

head("10. TASMANIA");
const coverageStart = homeBody.indexOf("National Coverage");
const coverage = homeBody.slice(coverageStart, homeBody.indexOf("</div>", coverageStart));
const cities = [...coverage.matchAll(/class="text-sm text-white\/55">([^<]+)</g)].map((m) =>
  m[1].trim(),
);
console.log("      coverage order:", cities.join(" -> "));
check("Tasmania present", cities.includes("Tasmania"));
check("Tasmania is last", cities[cities.length - 1] === "Tasmania");
check("Tasmania appears once", cities.filter((c) => c === "Tasmania").length === 1);

head("NAVIGATION");
for (const href of [
  "/",
  "/about",
  "/services",
  "/industries",
  "/careers",
  "/contact",
]) {
  check(`nav links ${href}`, homeBody.includes(`href="${href}"`));
}

head("ABOUT PAGE");
const about = await get("/about");
const aboutBody = stripScripts(about);
const aboutText = text(about);
const aboutH1s = about.match(/<h1[\s\S]*?<\/h1>/g) ?? [];
check("about page returns content", about.length > 1000);
check("exactly one h1", aboutH1s.length === 1);
check("collage hero present", aboutBody.includes("hero-collage-grid"));
check(
  "all nine collage tiles",
  [..."abcdefghi"].every((slot) => aboutBody.includes(`hero-tile--${slot}`)),
);
check("hero video tiles", (aboutBody.match(/<video/g) ?? []).length === 4);
check("canvas wordmark", aboutBody.includes("home-canvas-wordmark"));
check("no Glass Cleaning tile", !aboutText.includes("Glass Cleaning"));
check("no Sanitise tile", !/Sanitis/i.test(aboutText));
check("head office address", aboutText.includes("1 Raymond Avenue"));

head("NILFISK");
check("Nilfisk CS7000 Hybrid on homepage", homeText.includes("Nilfisk CS7000 Hybrid"));
check("described as combination sweeper-scrubber", homeText.includes("Combination sweeper-scrubber"));

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
