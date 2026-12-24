import assert from "node:assert/strict";
import {
  readFileSync,
  writeFileSync,
  existsSync,
  readdirSync,
  mkdtempSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { build } from "esbuild";
const root = path.resolve(import.meta.dirname, ".."),
  temporary = mkdtempSync(path.join(tmpdir(), "aquam-check-"));
const read = (p) => readFileSync(path.join(root, p), "utf8");
const compile = (s) =>
  ts.transpileModule(s, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
  }).outputText;
const mod = async (name, source) => {
  const file = path.join(temporary, name + ".mjs");
  writeFileSync(file, compile(source));
  return import(pathToFileURL(file).href);
};
try {
  for (const [i, base] of [
    "./",
    "/",
    "/aquam-uae/",
    "/aquam-uae///",
  ].entries()) {
    const { media } = await mod(
      "media-" + i,
      read("src/lib/media.ts").replace(
        "import.meta.env.BASE_URL",
        JSON.stringify(base),
      ),
    );
    assert.equal(
      media("/products/aq20x.webp"),
      base.replace(/\/+$/, "") + "/media/products/aq20x.webp",
    );
    assert.equal(
      media("datasheets/AQUAM-AQ-20X-UAE.pdf"),
      base.replace(/\/+$/, "") + "/datasheets/AQUAM-AQ-20X-UAE.pdf",
    );
  }
  const { products, bagTotal, depositFor, unitTotal } = await mod(
    "products",
    read("src/data/products.ts").replace(
      /['"]\.\.\/lib\/media['"]/,
      '"./media-0.mjs"',
    ),
  );
  assert.deepEqual(
    products.map((p) => p.id),
    ["aq-20x", "aq-20xr", "aq-80v", "aq-60v", "aq-200", "aq-1000"],
  );
  assert.deepEqual(
    products.map((p) => p.output),
    [22, 22, 80, 60, 200, 1000],
  );
  assert.deepEqual(
    products.map((p) => p.price),
    [28900, 21900, 89000, 135000, 229000, null],
  );
  assert.deepEqual(
    products.map((p) => p.typicalOutput),
    [12, 12, null, 24, null, null],
  );
  assert.equal(products[2].chilled, "Room-temperature dispense");
  assert.equal(
    products[4].activeKw,
    null,
    "Never convert 18.5 A into an invented power rating",
  );
  assert.equal(products[4].weight, "380 kg");
  for (const p of products) {
    assert.ok(existsSync(path.join(root, "public", p.datasheet)));
    if (p.image) assert.ok(existsSync(path.join(root, "public", p.image)));
    assert.equal(
      readFileSync(path.join(root, "public", p.datasheet))
        .subarray(0, 4)
        .toString(),
      "%PDF",
    );
    assert.match(p.autoPause, /≤15°C.*≤40% RH/);
  }
  const item = {
    key: "aq-20x",
    productId: "aq-20x",
    quantity: 2,
    addons: ["filters", "warranty"],
  };
  assert.equal(unitTotal(item), 32150);
  assert.equal(bagTotal([item]), 64300);
  assert.equal(depositFor(bagTotal([item])), 16075);
  const { calculateImpact, calculateRunningCost, defaultYield } = await mod(
    "impact",
    read("src/lib/impact.ts"),
  );
  assert.deepEqual(calculateImpact(50, 1, 1), {
    dailyLiters: 50,
    bottles500ml: 36500,
    plasticKg: 730,
    co2Tonnes: 7.3,
    jugs5Gal: 966,
  });
  assert.equal(defaultYield(products[0], "typical"), 12);
  assert.equal(defaultYield(products[0], "peak"), 22);
  assert.equal(defaultYield(products[2], "typical"), 32);
  const input = {
    product: products[0],
    units: 1,
    years: 1,
    dailyYield: 12,
    dailyKwh: 12.48,
    tariff: 0.38,
    benchmark: 2.5,
    annualFilter: 850,
    capitalPerUnit: 28900,
    launchBonus: true,
  };
  const one = calculateRunningCost(input);
  assert.equal(one.annualLitres, 4380);
  assert.equal(one.costs.firstYearFilters, 0);
  assert.equal(one.costs.filters, 850);
  assert.ok(Math.abs(one.costs.electricity - 1730.976) < 0.001);
  assert.ok(one.costs.payback > 3 && one.costs.payback < 4);
  const multi = calculateRunningCost({ ...input, units: 3, years: 5 });
  assert.equal(multi.annualLitres, one.annualLitres * 3);
  assert.equal(multi.costs.filters, 2550);
  assert.ok(
    Math.abs(
      multi.costs.operatingTotal -
        ((one.costs.electricity + 850) * 5 - 850) * 3,
    ) < 0.001,
  );
  assert.ok(Math.abs(multi.costs.payback - one.costs.payback) < 0.001);
  const semi = calculateRunningCost({
    ...input,
    product: products[3],
    annualFilter: 1700,
    years: 3,
  });
  assert.equal(semi.costs.firstYearFilters, 0);
  assert.equal(semi.costs.filters, 1700);
  assert.equal(
    calculateRunningCost({ ...input, benchmark: 0 }).costs.payback,
    Infinity,
  );
  assert.equal(
    calculateRunningCost({ ...input, capitalPerUnit: null }).costs.payback,
    null,
  );
  assert.equal(calculateRunningCost({ ...input, dailyKwh: null }).costs, null);
  assert.equal(
    calculateRunningCost({ ...input, annualFilter: null }).costs,
    null,
  );
  assert.equal(calculateRunningCost({ ...input, dailyYield: 0 }).costs, null);
  assert.equal(
    calculateRunningCost({ ...input, launchBonus: false }).costs
      .firstYearFilters,
    850,
  );
  const { recommendModel } = await mod(
    "finder",
    read("src/lib/modelFinder.ts"),
  );
  assert.equal(recommendModel(0, 0, 0).units, 2);
  assert.equal(recommendModel(1, 0, 2).units, 3);
  assert.equal(recommendModel(1, 1, 0).id, "aq-80v");
  assert.equal(recommendModel(1, 1, 2).compatible, false);
  assert.equal(recommendModel(3, 2, 0).compatible, false);
  assert.equal(recommendModel(3, 2, 1).id, "aq-1000");
  // Mock transport: never transmit a real inquiry in verification.
  globalThis.window = {
    location: { hostname: "aquam-uae.netlify.app" },
    setTimeout,
  };
  let posted;
  globalThis.fetch = async (url, options) => {
    posted = { url, ...options };
    return new Response("", { status: 200 });
  };
  const { submitNetlify } = await mod("forms", read("src/lib/forms.ts"));
  assert.equal(
    await submitNetlify({
      "form-name": "aquam-reservation",
      name: "Test & QA",
    }),
    "submitted",
  );
  assert.equal(posted.url, "/");
  assert.equal(posted.method, "POST");
  assert.equal(new URLSearchParams(posted.body).get("name"), "Test & QA");
  window.location.hostname = "localhost";
  assert.equal(await submitNetlify({ "form-name": "aquam-quote" }), "local");
  window.location.hostname = "aquam-uae.netlify.app";
  globalThis.fetch = async () => new Response("", { status: 500 });
  assert.equal(await submitNetlify({ "form-name": "aquam-quote" }), "local");
  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  assert.equal(await submitNetlify({ "form-name": "aquam-quote" }), "local");
  const css = read("src/style.css");
  for (const match of css.matchAll(/font-size:\s*([^;}]+)/g)) {
    for (const size of match[1].matchAll(/([\d.]+)(px|rem)/g))
      assert.ok(Number(size[1]) * (size[2] === "rem" ? 16 : 1) >= 11, match[0]);
  }
  const luminance = (hex) => {
    const rgb = hex
      .match(/[a-f\d]{2}/gi)
      .map((c) => parseInt(c, 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((a, b) => b - a);
    return (hi + 0.05) / (lo + 0.05);
  };
  for (const bg of ["F4F1EC", "EAE4DA", "F6F3EE", "ECE6DC"])
    for (const fg of ["151311", "171513", "62574C"])
      assert.ok(contrast(bg, fg) >= 4.5, `${bg}/${fg} ${contrast(bg, fg)}`);
  for (const fg of ["F4F1EC", "CFC4B6"])
    assert.ok(contrast("151311", fg) >= 4.5);
  for (const bg of ["34383C", "232629", "121110"])
    for (const fg of ["F6F3EE", "D0CECA", "CFC4B6"])
      assert.ok(contrast(bg, fg) >= 4.5, `${bg}/${fg} ${contrast(bg, fg)}`);
  assert.ok(contrast("F4F1EC", "756655") >= 3);
  assert.ok(contrast("151311", "A89885") >= 3);
  const html = read("dist/index.html");
  assert.ok(html.includes("Inter:wght@300;400;500;600"));
  assert.ok(html.includes("IBM+Plex+Mono"));
  for (const name of ["aquam-reservation", "aquam-quote"])
    assert.ok(html.includes(`name="${name}"`));
  const sourceFiles = [
    "src/App.tsx",
    ...readdirSync(path.join(root, "src/components"))
      .filter((x) => x.endsWith(".tsx"))
      .map((x) => "src/components/" + x),
    "src/data/products.ts",
    "src/style.css",
  ];
  const source = sourceFiles.map(read).join("\n");
  assert.ok(
    !/Confirmed on engineering|pour-closeup|desert-hero|LOADING SEQUENCE|frame-counter|chapter-rail|illustrativeYield/i.test(
      source,
    ),
  );
  assert.ok(!/\bconsidered\b|\bextraordinary\b|\beveryday\b/i.test(source));
  for (let i = 1; i <= 168; i++)
    assert.ok(
      existsSync(
        path.join(
          root,
          "public/media/frames",
          `frame-${String(i).padStart(4, "0")}.webp`,
        ),
      ),
    );
  // Render the actual component tree without browser APIs or any network traffic.
  const renderedModule = path.join(temporary, "render.cjs");
  await build({
    stdin: {
      contents: `import React from 'react'; import {renderToStaticMarkup} from 'react-dom/server'; import App from './src/App'; export const render = () => renderToStaticMarkup(React.createElement(App));`,
      resolveDir: root,
      loader: "tsx",
    },
    bundle: true,
    platform: "node",
    format: "cjs",
    outfile: renderedModule,
    define: { "import.meta.env": JSON.stringify({ BASE_URL: "./" }) },
    logLevel: "silent",
  });
  const { render } = (await import(pathToFileURL(renderedModule).href)).default;
  window.matchMedia = () => ({ matches: false });
  const warnings = [];
  const reportError = console.error;
  let markup;
  try {
    console.error = (...args) => warnings.push(args.join(" "));
    markup = render();
  } finally {
    console.error = reportError;
  }
  assert.deepEqual(warnings, [], "React must render without warnings");
  assert.equal((markup.match(/class="product-card"/g) || []).length, 6);
  assert.equal((markup.match(/<summary/g) || []).length, 23);
  const faqMarkup = markup.slice(markup.indexOf('<section id="faq"'), markup.indexOf('<section class="closing'));
  assert.equal((faqMarkup.match(/<summary/g) || []).length, 20, "All 20 verified FAQs remain");
  const sectionOrder = [...markup.matchAll(/<section[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(sectionOrder, ["arrival", "spaces", "collection", "water-quality", "impact", "heritage", "ownership", "faq", "concierge"]);
  assert.equal((markup.match(/type="range"/g) || []).length, 1);
  assert.ok(!markup.includes("<select"), "Open calculator controls use pills");
  const chapters = [...markup.matchAll(/class="eyebrow">(0[1-9]) \/ /g)].map(
    (m) => m[1],
  );
  assert.deepEqual(chapters, [
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
  ]);
  for (const p of products) assert.ok(markup.includes(`./${p.datasheet}`));
  window.matchMedia = () => ({ matches: true });
  const reduced = render();
  assert.ok(reduced.includes("reduced-story"));
  assert.ok(!reduced.includes("<canvas"));
  console.log(
    "PASS: six-model facts/pricing/PDFs, relative deployment paths, reservation arithmetic, cost/bonus/payback edge cases, model suitability, mock form success/failure, fonts, contrast, prohibited content, 168 animation assets, warning-free React rendering, 20 FAQs, six editorial chapters, ordered sections, pill controls and reduced-motion markup.",
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
