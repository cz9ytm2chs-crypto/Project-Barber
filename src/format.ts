/** Russian price and duration formatting shared across sections. */
export const rub = (n: number) => `${n.toLocaleString('ru-RU')} ₽`

export function years(n: number) {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return `${n} год`
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} года`
  return `${n} лет`
}
