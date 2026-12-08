const DAY = 24 * 60 * 60 * 1000;

export function calcTotal(price, rentalType, startStr, endStr, quantity) {
  if (!startStr || !endStr) return null;
  const start = new Date(`${startStr}T00:00:00Z`);
  const end = new Date(`${endStr}T00:00:00Z`);
  if (isNaN(start) || isNaN(end) || end < start) return null;
  const days = Math.round((end - start) / DAY) + 1;
  const units =
    rentalType === "Weekly"
      ? Math.ceil(days / 7)
      : rentalType === "Monthly"
      ? Math.ceil(days / 30)
      : days;
  return { days, units, total: Math.round(price * units * quantity * 100) / 100 };
}