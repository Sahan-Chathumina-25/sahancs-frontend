export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}
