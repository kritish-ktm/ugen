import { cities } from '../../../lib/sun'
import type { Weather } from '../../../lib/weather'
import { providerJson } from '../../../lib/provider-json'

type Forecast = {
  domain: { axes: { t: { values: string[] } } }
  ranges: Record<string, { values: (number | null)[] }>
}

export async function GET(request: Request) {
  const city = cities[Number(new URL(request.url).searchParams.get('city') ?? 0)]
  if (!city) return Response.json({ error: 'Unknown city' }, { status: 400 })
  const url = new URL('https://opendataapi.dmi.dk/v1/forecastedr/collections/harmonie_dini_sf/position')
  url.search = new URLSearchParams({
    coords: 'POINT(' + city.lon + ' ' + city.lat + ')', crs: 'crs84',
    'parameter-name': 'temperature-2m,fraction-of-cloud-cover,total-precipitation',
  }).toString()
  try {
    const now = Date.now()
    const currentIndex = (data:Forecast) => {
      const times=data?.domain?.axes?.t?.values
      if (!Array.isArray(times)) return -1
      return times.findIndex((time,i)=>{
        const temperature=data.ranges?.['temperature-2m']?.values?.[i]
        return Date.parse(time)>=now-3600000 && Date.parse(time)<=now+3*3600000 && typeof temperature==='number' && Number.isFinite(temperature)
      })
    }
    const forecast = await providerJson<Forecast>(url,900,data=>currentIndex(data)>=0)
    const times = forecast.domain.axes.t.values
    const temperatures = forecast.ranges['temperature-2m'].values
    const index = currentIndex(forecast)
    const kelvin = temperatures[index]
    if (index < 0 || typeof kelvin !== 'number' || !Number.isFinite(kelvin)) throw new Error('No current forecast')
    const clouds = forecast.ranges['fraction-of-cloud-cover']?.values[index] ?? 0
    const accumulated = forecast.ranges['total-precipitation']?.values ?? []
    const rain = (accumulated[index] ?? 0) - (accumulated[index - 1] ?? 0)
    const data: Weather = { temperature: Math.round(kelvin - 273.15), condition: rain > .15 ? 'rain' : clouds > .55 ? 'cloud' : 'sun', time: times[index] }
    return Response.json(data)
  } catch {
    return Response.json({ error: 'Forecast unavailable' }, { status: 503 })
  }
}
