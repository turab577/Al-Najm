// Single source of pricing for the enrollment form and the checkout API.
// Each student picks a plan. Two or more students on the Regular plan
// (8 classes / month) are billed at the family package price.

export const PLANS = [
  { id: "starter", name: "Starter", classes: "4 classes / month", perWeek: "1 class / week", price: 30 },
  { id: "regular", name: "Regular", classes: "8 classes / month", perWeek: "2 classes / week", price: 40 },
  { id: "popular", name: "Popular", classes: "12 classes / month", perWeek: "3 classes / week", price: 50 },
  { id: "intensive", name: "Intensive", classes: "20 classes / month", perWeek: "5 classes / week", price: 70 },
];
export const FAMILY = { 2: 75, 3: 105, 4: 130 };
export const FAMILY_EXTRA = 30; // each student beyond 4
export const MONTHS = [3, 6, 12];
export const MAX_STUDENTS = 8;

export const planById = (id) => PLANS.find((p) => p.id === id);

// students: [{ plan }]. Returns per-student monthly shares and totals (USD).
export function quote(students, months, type) {
  const regular = students.filter((s) => s.plan === "regular").length;
  const family = regular >= 2 ? FAMILY[Math.min(regular, 4)] + Math.max(0, regular - 4) * FAMILY_EXTRA : null;
  const shares = students.map((s) => {
    const p = planById(s.plan);
    if (!p) return 0;
    return family && s.plan === "regular" ? family / regular : p.price;
  });
  const monthly = Math.round(shares.reduce((a, b) => a + b, 0) * 100) / 100;
  const total = type === "upfront" ? Math.round(monthly * months * 100) / 100 : monthly;
  return { shares, monthly, total, family: family ? { students: regular, price: family } : null };
}
