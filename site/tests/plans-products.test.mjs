import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { companyPages } from '../company-pages.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const home = read('index.html');
const app = read('app.js');

test('the plans keep their names and carry no prices', () => {
  for (const plan of ['Aadhara', 'Sthamba', 'Shikhara', 'Mandala']) {
    assert.ok(home.includes(`<b>${plan}</b>`), `${plan} button`);
    assert.ok(app.includes(`name: '${plan}'`), `${plan} card`);
  }
  for (const [name, text] of Object.entries({ home, app, ...Object.fromEntries(Object.entries(companyPages).map(([key, page]) => [key, page.html])) })) {
    assert.doesNotMatch(text, /₹|&#8377;|\bINR\b|per student, per year/, name);
  }
});

test('the products page lists all five products', () => {
  for (const id of ['atrium', 'pariksha', 'campus-os', 'pay', 'athlos']) assert.ok(companyPages.products.html.includes(`id="${id}"`), id);
});
