import assert from 'node:assert/strict';
import test from 'node:test';
import { monthlyTotal, plans, searchPlans, yearlyPrice, yearlyTotal } from '../lib/plans.ts';

test('an empty search finds every plan', () => assert.equal(searchPlans(plans, '  ').length, plans.length));
test('search ignores capital letters', () => assert.deepEqual(searchPlans(plans, 'NOTES').map((p) => p.id), ['notes']));
test('search also looks at the use', () => assert.deepEqual(searchPlans(plans, 'team').map((p) => p.id), ['calendar']));
test('adds the monthly prices', () => assert.equal(monthlyTotal([plans[2]!, plans[3]!]), 12.5));
test('no plans cost nothing', () => assert.equal(monthlyTotal([]), 0));

test('yearly price is 10 times the monthly price', () => assert.equal(yearlyPrice(4.1), 41));
test('yearly price of 0 is 0', () => assert.equal(yearlyPrice(0), 0));
test('yearly price refuses a negative price', () => assert.throws(() => yearlyPrice(-1), /Monthly price must not be negative/));
test('adds the yearly prices of the shown plans', () => assert.equal(yearlyTotal([plans[2]!, plans[3]!]), 125));
test('no plans cost nothing for a year either', () => assert.equal(yearlyTotal([]), 0));
