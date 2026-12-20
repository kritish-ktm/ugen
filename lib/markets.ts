import { addDays, getISOWeek } from 'date-fns'
import { dateKey } from './holidays.ts'
import { fromDateKey } from './iso-week.ts'
import type { DenmarkEvent } from './denmark-events.ts'

export const marketGuides = [
  { name: 'Veras Market under Buen', city: 'København', place: 'Bispeengen 20, Frederiksberg', da: '2027: søndage fra 4. april til 28. november, 10–15. Sommerpause i uge 28–30 ifølge arrangørens sæsonplan. Tjek ændringer hos Veras.', en: '2027: Sundays 4 April–28 November, 10–15, with a summer break in weeks 28–30 under the organiser’s season rules. Check changes with Veras.', url: 'https://verasvintage.dk/market/koebenhavn/' },
  { name: 'Gentofte Loppemarked', city: 'Gentofte', place: 'Bregnegårdsvej 2A, Charlottenlund', da: '2027-datoer afventer bekræftelse i Ugen. Den tidligere sæson var 12. april–4. oktober 2026, søndage 08–14. Se arrangørens kalender.', en: '2027 dates await confirmation in Ugen. The previous season ran 12 April–4 October 2026, Sundays 08–14. Check the organiser’s calendar.', url: 'https://www.gentofteloppemarked.dk/' },
  { name: 'Loppemarked i Bella', city: 'København', place: 'Bella Center, Ørestad', da: 'Bekræftet: 16.–17. januar 2027. Lørdag 10–17, søndag 10–16. Entré og eventuelle ændringer: se arrangøren.', en: 'Confirmed: 16–17 January 2027. Saturday 10–17, Sunday 10–16. Check admission and any changes with the organiser.', url: 'https://loppemarkedibella.dk/' },
  { name: 'Veras Market · Storms Pakhus', city: 'Odense', place: 'Seebladsgade 22, Odense', da: 'Bekræftede 2027-datoer: 14. februar, 14. marts, 11. april, 9. maj og 15. august, 11–16. Flere datoer kan komme til; brug Veras’ kalender.', en: 'Confirmed 2027 dates: 14 February, 14 March, 11 April, 9 May and 15 August, 11–16. More dates may be added; check the Veras calendar.', url: 'https://verasvintage.dk/market/odense/' },
  { name: 'Loppemarked Odense', city: 'Odense', place: 'Edisonsvej, Odense C', da: '2027-datoer afventer bekræftelse i Ugen. Den tidligere sæson var 12. april–4. oktober 2026, søndage 09–15. Se næste sæson hos arrangøren.', en: '2027 dates await confirmation in Ugen. The previous season ran 12 April–4 October 2026, Sundays 09–15. Check the next season with the organiser.', url: 'https://loppemarked-odense.dk/' },
] as const

// Source pages reviewed 20 December 2026. Only explicitly researched years
// are expanded; specific event dates take priority over generic recurrence text.
export function sundayMarkets(year: number): DenmarkEvent[] {
  if (year !== 2026 && year !== 2027) return []
  const events: DenmarkEvent[] = []
  function season(first: string, last: string, guide: typeof marketGuides[number], time: string, closedWeeks: number[] = []) {
    for (let date = fromDateKey(first); dateKey(date) <= last; date = addDays(date, 7)) {
      if (closedWeeks.includes(getISOWeek(date))) continue
      const key = dateKey(date)
      events.push({ da: guide.name, en: guide.name, city: guide.city, start: key, end: key, url: guide.url, kind: 'market', time, place: guide.place, schedule: true })
    }
  }
  if (year === 2026) {
    season('2026-04-05', '2026-11-29', marketGuides[0], '10:00–15:00', [28,29,30])
    season('2026-04-12', '2026-10-04', marketGuides[1], '08:00–14:00')
    season('2026-04-12', '2026-10-04', marketGuides[4], '09:00–15:00')
  } else {
    season('2027-04-04', '2027-11-28', marketGuides[0], '10:00–15:00', [28,29,30])
    for (const [guide, dates, time] of [
      [marketGuides[2], ['2027-01-16'], '10:00–17:00'],
      [marketGuides[2], ['2027-01-17'], '10:00–16:00'],
      [marketGuides[3], ['2027-02-14','2027-03-14','2027-04-11','2027-05-09','2027-08-15'], '11:00–16:00'],
    ] as const) for (const key of dates) events.push({da:guide.name,en:guide.name,city:guide.city,place:guide.place,url:guide.url,start:key,end:key,kind:'market',time})
  }
  return events
}
