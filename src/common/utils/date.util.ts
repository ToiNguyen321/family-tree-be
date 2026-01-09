export function toDate(
  value: string | number | Date | undefined,
): Date | undefined {
  if (value === undefined) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}
