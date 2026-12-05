const TA_DIGITS = ["௦", "௧", "௨", "௩", "௪", "௫", "௬", "௭", "௮", "௯"];

/** Renders a Latin number using Tamil numerals for the Tamil-first UI. */
export function toBnNumber(value: number | string): string {
  return String(value).replace(/\d/g, (d) => TA_DIGITS[Number(d)]);
}
