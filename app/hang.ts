import bearings from "./bearings.json";

/** Pulls text left by its first letter's side bearing (in ems, DM Sans 400), so its ink starts on the column. */
export function hang(text: string | null | undefined) {
  const b = (bearings as Record<string, number>)[(text ?? "")[0]] ?? 0;
  return { marginLeft: `${-b}em` };
}
