export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const money = (n) => `$${Number(n || 0).toFixed(2)}`;