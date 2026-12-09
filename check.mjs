import assert from 'node:assert/strict';
import { test } from 'node:test';
import { app, fractalData, fitDimension } from './app.mjs';

test(app.title, () => app.check());
test('whole valid iterations and known shapes are required', () => {
  assert.throws(() => fractalData('carpet', 0), RangeError);
  assert.throws(() => fractalData('carpet', 2.5), RangeError);
  assert.throws(() => fractalData('unknown', 3), RangeError);
  assert.throws(() => fitDimension([[1, 1], [1, 2]]), RangeError);
});
test('the triangle has three copies and the fit works on chosen fine scales', () => {
  const { counts, dimension } = fractalData('gasket', 4);
  assert.deepEqual(counts, [[1, 1], [2, 3], [4, 9], [8, 27], [16, 81]]);
  assert.ok(Math.abs(fitDimension(counts).slope - dimension) < 1e-12);
  assert.ok(Math.abs(fitDimension(counts.slice(-3)).slope - dimension) < 1e-12);
  assert.equal(fitDimension([[1, 1], [2, 2], [4, 16]]).slope, 2);
});
