export function containsBengaliScript(value: string): boolean {
  return /[\u0980-\u09ff]/u.test(value);
}
