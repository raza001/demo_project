'use client';
import { useState } from 'react';
import { monthlyTotal, plans, searchPlans, yearlyPrice, yearlyTotal } from '../lib/plans.ts';

export function PlanList() {
  const [text, setText] = useState('');
  const found = searchPlans(plans, text);
  return (
    <>
      <label htmlFor="search">Search plans</label>
      <input id="search" type="search" value={text} onChange={(e) => setText(e.target.value)} />
      <ul>
        {found.map((p) => (
          <li key={p.id}>
            <span><strong>{p.name}</strong><small>{p.use}</small></span>
            <span>${p.monthly} a month</span>
            <span>${yearlyPrice(p.monthly)} a year</span>
          </li>
        ))}
      </ul>
      <p className="total"><span>All plans shown</span><span>${monthlyTotal(found)} a month</span><span>${yearlyTotal(found)} a year</span></p>
    </>
  );
}
