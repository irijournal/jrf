import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plain, halves, shut, chem } from '../../src/lib/marks.js';
import { rnd, gcd, lcm, N, F, P, B, read, same, judge } from '../../src/lib/drill.js';

test('marks become plain text for search, voice and labels', () => {
  assert.equal(plain('**Sum** of [[zero|zeroes]] _x_'), 'Sum of zeroes x'); assert.equal(plain('$−{{b//a}}$'), '−b/a'); assert.equal(plain('$√{b² − 4ac}$'), '√(b² − 4ac)'); assert.equal(plain('x^{5} + 10^{−3}'), 'x⁵ + 10⁻³'); assert.equal(plain('H~{2}O'), 'H2O'); assert.equal(plain('{{1//{{2//3}}}}'), '1/(2/3)'); assert.equal(plain('snake_case'), 'snake_case');
  assert.deepEqual(halves('{{1//2}}//3'), ['{{1//2}}', '3']); assert.equal(shut('{a{b}c}d', 0), 6);
});
test('numbers, fractions and polynomials are written as in a book', () => {
  assert.equal(gcd(12, -18), 6); assert.equal(lcm(6, 20), 60); assert.equal(N(-2.5), '−2.5'); assert.equal(N(-0.0001), '0'); assert.equal(F(6, -4), '−{{3//2}}'); assert.equal(F(8, 4), '2'); assert.equal(P([1, 'x²'], [-1, 'x'], [-6, '']), 'x² − x − 6'); assert.equal(P([0, 'x²'], [-3, 'x'], [0, '']), '−3x'); assert.equal(B(-3), '(−3)');
});
test('what a student types is understood', () => {
  for (const [s, v] of [['3', 3], ['-3', -3], ['−3/2', -1.5], ['1.50', 1.5], [' 3 / 2 ', 1.5], ['2√3', 2 * Math.sqrt(3)], ['-√5', -Math.sqrt(5)], ['√3/2', Math.sqrt(3) / 2], ['३.५', 3.5], ['12 cm', 12], ['45°', 45], ['1,000', 1000]]) assert.ok(same(read(s), v), `${s} is ${read(s)}`);
  for (const s of ['', 'x', '3/0', '1/2/3', '--4']) assert.ok(Number.isNaN(read(s)), s);
  const k = { free: true, f: [['', -1], ['', 4]] }; assert.deepEqual(judge(k, ['4', '-1']), [true, true]); assert.deepEqual(judge(k, ['4', '4']), [true, false]); assert.equal(judge(k, ['4', '']), null); assert.deepEqual(judge({ f: [['', -1], ['', 4]] }, ['4', '-1']), [false, false]);
});
test('the same seed gives the same question', () => { const a = rnd(5), b = rnd(5); for (let i = 0; i < 20; i++) assert.equal(a.int(-9, 9), b.int(-9, 9)); const r = rnd(1); for (let i = 0; i < 200; i++) { const v = r.nz(-2, 2); assert.ok(v && v >= -2 && v <= 2); } assert.deepEqual(rnd(3).mix([1, 2, 3, 4]).sort(), [1, 2, 3, 4]); });
test('chemistry is read as plain text and drawn with lowered figures', () => { assert.equal(plain('#6CO2 + 12H2O -->{sunlight//chlorophyll} C6H12O6#'), '6CO2 + 12H2O ⟶ (sunlight, chlorophyll) C6H12O6'); assert.equal(plain('#Ca(OH)2 <=> CaO#'), 'Ca(OH)2 ⇌ CaO'); assert.equal(chem('2Al2(SO4)3'), '2Al~{2}(SO~{4})~{3}'); });
