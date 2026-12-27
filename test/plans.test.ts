import assert from 'node:assert/strict';
import test from 'node:test';
import { monthlyTotal, plans, searchPlans } from '../lib/plans.ts';

test('an empty search finds every plan', () => assert.equal(searchPlans(plans, '  ').length, plans.length));
test('search ignores capital letters', () => assert.deepEqual(searchPlans(plans, 'NOTES').map((p) => p.id), ['notes']));
test('search also looks at the use', () => assert.deepEqual(searchPlans(plans, 'team').map((p) => p.id), ['calendar']));
test('adds the monthly prices', () => assert.equal(monthlyTotal([plans[2]!, plans[3]!]), 12.5));
test('no plans cost nothing', () => assert.equal(monthlyTotal([]), 0));
