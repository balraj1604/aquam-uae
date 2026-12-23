import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const root = path.resolve(import.meta.dirname, '..');
const temporary = mkdtempSync(path.join(tmpdir(), 'aquam-check-'));
try {
  const compile = source => ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  const mediaSource = readFileSync(path.join(root, 'src/lib/media.ts'), 'utf8');
  for (const [index, base] of ['./', '/', '/aquam-uae/', '/aquam-uae///'].entries()) {
    const mediaPath = path.join(temporary, `media-${index}.mjs`);
    writeFileSync(mediaPath, compile(mediaSource.replace('import.meta.env.BASE_URL', JSON.stringify(base))));
    const { media } = await import(pathToFileURL(mediaPath).href);
    assert.equal(media('/products/aq20x.webp'), `${base.replace(/\/+$/, '')}/media/products/aq20x.webp`);
    assert.ok(!media('products/aq20x.webp').includes('//'));
  }
  const source = readFileSync(path.join(root, 'src/data/products.ts'), 'utf8').replace("'../lib/media'", "'./media-0.mjs'");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
  const modulePath = path.join(temporary, 'products.mjs'); writeFileSync(modulePath, outputText);
  const { products, bagTotal, depositFor, unitTotal, ENGINEERING_CONFIRMATION } = await import(pathToFileURL(modulePath).href);
  assert.deepEqual(products.map(p => p.price), [28900, 21900, 89000, 135000, 229000, null]);
  assert.deepEqual(products.filter(p => p.price !== null).map(p => depositFor(p.price)), [7225, 5475, 22250, 33750, 57250]);
  assert.deepEqual(products.map(p => p.output), [20, 20, 80, 60, 200, 1000]);
  const bronze = { key:'aq-20x', productId:'aq-20x', quantity:2, addons:['filters','warranty'] };
  const white = { key:'aq-20xr', productId:'aq-20xr', quantity:1, addons:[] };
  assert.equal(unitTotal(bronze), 32150);
  assert.equal(bagTotal([bronze]), 64300); assert.equal(depositFor(bagTotal([bronze])), 16075);
  assert.equal(bagTotal([bronze, white]), 86200); assert.equal(depositFor(bagTotal([bronze, white])), 21550);
  assert.equal(bagTotal([bronze, white]) - depositFor(bagTotal([bronze, white])), 64650);
  assert.equal(bagTotal([]), 0);
  assert.equal(bagTotal([{...bronze, addons:[], quantity:1}]), 28900);
  assert.equal(depositFor(29750), 7437.5);
  for (const product of products) assert.ok(existsSync(path.join(root, 'public', product.image)), product.image);
  // Supplied executive specification sheet: unknown measurements must stay unknown.
  for (const id of ['aq-80', 'aq-1000']) {
    const product = products.find(item => item.id === id);
    for (const field of ['dimensions', 'weight', 'tank', 'power']) assert.equal(product[field], ENGINEERING_CONFIRMATION, `${id}.${field}`);
  }
  assert.equal(products.find(p => p.id === 'aq-20xr').tank, ENGINEERING_CONFIRMATION);
  assert.equal(products.find(p => p.id === 'aq-200').weight, '600 kg (provisional)');
  assert.equal(products.find(p => p.id === 'aq-1000').chilled, ENGINEERING_CONFIRMATION);
  const impactPath = path.join(temporary, 'impact.mjs');
  writeFileSync(impactPath, compile(readFileSync(path.join(root, 'src/lib/impact.ts'), 'utf8')));
  const { calculateImpact } = await import(pathToFileURL(impactPath).href);
  assert.deepEqual(calculateImpact(50, 1, 1), { dailyLiters: 50, bottles500ml: 36500, plasticKg: 730, co2Tonnes: 7.3, jugs5Gal: 966 });
  assert.deepEqual(calculateImpact(20, 1, 1), { dailyLiters: 20, bottles500ml: 14600, plasticKg: 292, co2Tonnes: 2.92, jugs5Gal: 386 });
  assert.deepEqual(calculateImpact(1000, 20, 5), { dailyLiters: 20000, bottles500ml: 73000000, plasticKg: 1460000, co2Tonnes: 14600, jugs5Gal: 1931217 });
  assert.deepEqual(calculateImpact(60, 3, 3), { dailyLiters: 180, bottles500ml: 394200, plasticKg: 7884, co2Tonnes: 78.84, jugs5Gal: 10429 });
  const renderComponent = async (name, props = {}) => {
    const source = readFileSync(path.join(root, `src/components/${name}.tsx`), 'utf8');
    let code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    code = code.replaceAll("'../data/products'", "'./products.mjs'").replaceAll("'../lib/impact'", "'./impact.mjs'")
      .replaceAll('"react/jsx-runtime"', JSON.stringify(pathToFileURL(path.join(root, 'node_modules/react/jsx-runtime.js')).href))
      .replaceAll("'react'", JSON.stringify(pathToFileURL(path.join(root, 'node_modules/react/index.js')).href));
    const target = path.join(temporary, `${name}.mjs`);
    writeFileSync(target, code);
    const component = await import(pathToFileURL(target).href);
    return renderToStaticMarkup(createElement(component[name], props));
  };
  const renderWarnings = [];
  const originalError = console.error;
  let impact, collection;
  try {
    console.error = (...args) => renderWarnings.push(args.join(' '));
    impact = await renderComponent('Impact');
    collection = await renderComponent('Collection', { onSelect() {}, onReserve() {}, onQuote() {} });
  } finally { console.error = originalError; }
  assert.deepEqual(renderWarnings, [], 'React rendering must not emit warnings');
  assert.equal((impact.match(/data-metric=/g) || []).length, 4);
  assert.equal((impact.match(/aria-pressed="true"/g) || []).length, 2);
  assert.equal((impact.match(/class="readiness-number technical"/g) || []).length, 6);
  assert.ok(impact.includes('14,600') && impact.includes('292') && impact.includes('2.92') && impact.includes('386'));
  assert.equal((impact.match(/<option/g) || []).length, 20);
  assert.equal((impact.match(/role="img"/g) || []).length, 3);
  assert.equal((collection.match(/class="comparison-model"/g) || []).length, 6);
  assert.equal((collection.match(/<th scope="col"/g) || []).length, 10);
  for (const label of ['Mori Building', 'Nomura Real Estate', 'Tokyo Metropolitan Government', 'Noto Peninsula', '12 × AQ-60V', 'SusHi Tech Global']) assert.ok(impact.includes(label));
  const frames = Array.from({length:168}, (_,i) => `frame-${String(i+1).padStart(4,'0')}.webp`);
  assert.equal(readdirSync(path.join(root,'public/media/frames')).filter(f=>/^frame-\d{4}\.webp$/.test(f)).length,168);
  for (const frame of frames) assert.ok(existsSync(path.join(root,'public/media/frames',frame)),frame);
  assert.ok(!existsSync(path.join(root,'public/images')));
  const pkg = JSON.parse(readFileSync(path.join(root,'package.json'),'utf8'));
  assert.ok(!pkg.dependencies.three && !pkg.devDependencies['@types/three']);
  const index = readFileSync(path.join(root,'dist/index.html'),'utf8');
  assert.ok(index.includes('./media/poster.webp'));
  assert.ok(index.includes('Plus+Jakarta+Sans') && index.includes('JetBrains+Mono'));
  assert.ok(!/Cormorant|Garamond|ital,wght/.test(index));
  const localAssets = [...index.matchAll(/(?:src|href)="(\.\/[^"?#]+)"/g)].map(match => match[1]);
  assert.ok(localAssets.length >= 4);
  for (const asset of localAssets) {
    assert.ok(existsSync(path.join(root, 'dist', asset)), asset);
    for (const base of ['https://example.com/', 'https://example.com/aquam-uae/']) assert.equal(new URL(asset, base).href, base + asset.slice(2));
  }
  const bundledJs = readdirSync(path.join(root,'dist/assets')).filter(f=>f.endsWith('.js')).map(f=>readFileSync(path.join(root,'dist/assets',f),'utf8')).join('');
  assert.ok(bundledJs.includes('/media/'));
  assert.ok(!bundledJs.includes('/aquam-uae/media/'));
  assert.ok(!/WebGLRenderer|THREE\.REVISION/.test(bundledJs));
  console.log('PASS: supplied spec placeholders; impact benchmark, default, multi-unit and maximum scenarios; warning-free React rendering, calculator controls, SVGs, checklist, proof and comparison; six-model pricing, extras, deposits, balances; 168 frames, product images and fonts; relative root/subpath assets and slash-safe media joins.');
} finally { rmSync(temporary,{recursive:true,force:true}); }
