export function isValidSpecificDate(input: string): boolean {
  if (typeof input !== 'string') return false;
  const date = input.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date);
  // Date normalizes 31 April to 1 May. Round-trip before comparing local days.
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return false;
  const today = new Date();
  return parsed.getTime() >= Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
}
