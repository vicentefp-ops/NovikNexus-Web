import catalog from './centres.json'
import fallback from './reach-snapshot.json'

export type Region = {
  es: string
  en: string
  view: [longitude:number, latitude:number]
  countries: [iso:string,longitude:number,latitude:number][]
}
const views:Omit<Region,'countries'>[]=[
  {es:'América',en:'Americas',view:[-84,12]},
  {es:'Europa',en:'Europe',view:[12,47]},
  {es:'África',en:'Africa',view:[21,1]},
  {es:'Asia',en:'Asia',view:[82,29]},
  {es:'Oceanía',en:'Oceania',view:[147,-25]}
]
// Only ISO codes select a public country centre. Never use personal coordinates.
export const centres=new Map(Object.entries(catalog))
export function groupCountries(codes:string[]):Region[]{
  const groups:Region[]=views.map(view=>({...view,countries:[]}))
  for(const code of new Set(codes)){
    const row=centres.get(code)
    if(row)groups[row[2]].countries.push([code,row[0],row[1]])
  }
  return groups
}
export const regions=groupCountries([...fallback.periovox,...fallback.novik])
export const totalCountries=regions.reduce((n,r)=>n+r.countries.length,0)
