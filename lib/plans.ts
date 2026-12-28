export type Plan = { id: string; name: string; use: string; monthly: number };

export const plans: Plan[] = [
  { id: 'notes', name: 'Notes', use: 'Write and share notes', monthly: 4.1 },
  { id: 'boards', name: 'Boards', use: 'Plan work on a board', monthly: 7.2 },
  { id: 'calendar', name: 'Calendar', use: 'Share a team calendar', monthly: 3.5 },
  { id: 'files', name: 'Files', use: 'Store files in one place', monthly: 9 },
];

/** Finds plans by name or use. An empty search finds all. */
export function searchPlans(list: Plan[], text: string): Plan[] {
  const words = text.trim().toLowerCase();
  return list.filter((p) => `${p.name} ${p.use}`.toLowerCase().includes(words));
}

export function monthlyTotal(list: Plan[]): number {
  return list.reduce((sum, p) => sum + p.monthly, 0);
}

/** A year costs 10 monthly payments (12 months, 2 free). Refuses negative prices. */
export function yearlyPrice(monthly: number): number {
  if (monthly < 0) throw new Error('Monthly price must not be negative');
  return monthly * 10;
}

export function yearlyTotal(list: Plan[]): number {
  return list.reduce((sum, p) => sum + yearlyPrice(p.monthly), 0);
}
