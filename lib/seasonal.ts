export function isChristmasSeason(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const [,month,day]=date.split('-').map(Number)
  return month===12&&day>=1&&day<=31 || month===1&&day>=1&&day<=6
}
