/**
 * Dates as the site prints them: "10 Oct 2026". Pure and dependency-free, so a
 * client component can import it without pulling in a service.
 */

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * "2026-10-10" -> "10 Oct 2026", "2024-05" -> "May 2024", "2024" -> "2024".
 * Built by hand rather than with toLocaleDateString, which would parse the ISO
 * date as UTC midnight and print the day before in any timezone west of it.
 */
export function formatDate(date?: string): string {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  if (!month) return year;
  const name = MONTHS[Number(month) - 1];
  return day ? `${Number(day)} ${name} ${year}` : `${name} ${year}`;
}

/**
 * A sale date as the model files store it, "26/07/2024", printed the same way
 * as every other date: "26 Jul 2024". Anything else is shown as stored.
 */
export function formatSaleDate(date: string): string {
  const m = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? formatDate(`${m[3]}-${m[2]}-${m[1]}`) : date;
}
