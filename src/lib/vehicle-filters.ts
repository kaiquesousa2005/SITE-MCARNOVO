import type { Vehicle } from "@/types/vehicle"
import { getEffectivePrice } from "@/lib/vehicles"

export type SortKey = "recentes" | "preco-menor" | "preco-maior" | "ano-novo" | "km-menor"

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recentes", label: "Mais recentes" },
  { value: "preco-menor", label: "Menor preço" },
  { value: "preco-maior", label: "Maior preço" },
  { value: "ano-novo", label: "Ano mais novo" },
  { value: "km-menor", label: "Menor quilometragem" },
]

export const PRICE_STEPS = [20000, 30000, 40000, 50000, 60000, 80000, 100000, 120000, 150000, 200000, 300000]
export const KM_STEPS = [10000, 30000, 50000, 80000, 100000, 150000]

export type ListKey = "marcas" | "carrocerias" | "cambios" | "combustiveis"

export interface Filters {
  q: string
  tipo: "" | "carro" | "moto"
  marcas: string[]
  carrocerias: string[]
  cambios: string[]
  combustiveis: string[]
  precoMin?: number
  precoMax?: number
  anoMin?: number
  anoMax?: number
  kmMax?: number
  unicoDono: boolean
  oferta: boolean
  ordem: SortKey
}

const LIST_PARAMS: Record<ListKey, string> = {
  marcas: "marca",
  carrocerias: "carroceria",
  cambios: "cambio",
  combustiveis: "combustivel",
}

const NUMBER_PARAMS = ["precoMin", "precoMax", "anoMin", "anoMax", "kmMax"] as const

function parseNumber(value: string | null) {
  if (!value) return undefined
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : undefined
}

function parseList(value: string | null) {
  return value ? value.split(",").map((v) => v.trim()).filter(Boolean) : []
}

export function parseFilters(params: URLSearchParams): Filters {
  const tipo = params.get("tipo")
  const ordem = params.get("ordem") as SortKey | null
  return {
    q: params.get("q") ?? "",
    tipo: tipo === "carro" || tipo === "moto" ? tipo : "",
    marcas: parseList(params.get("marca")),
    carrocerias: parseList(params.get("carroceria")),
    cambios: parseList(params.get("cambio")),
    combustiveis: parseList(params.get("combustivel")),
    precoMin: parseNumber(params.get("precoMin")),
    precoMax: parseNumber(params.get("precoMax")),
    anoMin: parseNumber(params.get("anoMin")),
    anoMax: parseNumber(params.get("anoMax")),
    kmMax: parseNumber(params.get("kmMax")),
    unicoDono: params.get("unicoDono") === "1",
    oferta: params.get("oferta") === "1",
    ordem: ordem && SORT_OPTIONS.some((o) => o.value === ordem) ? ordem : "recentes",
  }
}

export function serializeFilters(filters: Filters): string {
  const params = new URLSearchParams()
  if (filters.q.trim()) params.set("q", filters.q.trim())
  if (filters.tipo) params.set("tipo", filters.tipo)
  for (const key of Object.keys(LIST_PARAMS) as ListKey[]) {
    if (filters[key].length) params.set(LIST_PARAMS[key], filters[key].join(","))
  }
  for (const key of NUMBER_PARAMS) {
    const value = filters[key]
    if (value) params.set(key, String(value))
  }
  if (filters.unicoDono) params.set("unicoDono", "1")
  if (filters.oferta) params.set("oferta", "1")
  if (filters.ordem !== "recentes") params.set("ordem", filters.ordem)
  return params.toString()
}

export const EMPTY_FILTERS: Filters = parseFilters(new URLSearchParams())

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function matches(vehicle: Vehicle, filters: Filters, ignore?: ListKey | "tipo") {
  if (filters.q) {
    const haystack = normalize(`${vehicle.marca} ${vehicle.modelo} ${vehicle.versao ?? ""} ${vehicle.ano} ${vehicle.cor ?? ""}`)
    const terms = normalize(filters.q).split(/\s+/).filter(Boolean)
    if (!terms.every((term) => haystack.includes(term))) return false
  }
  if (ignore !== "tipo" && filters.tipo && (vehicle.tipoVeiculo ?? "carro") !== filters.tipo) return false
  if (ignore !== "marcas" && filters.marcas.length && !filters.marcas.includes(vehicle.marca)) return false
  if (ignore !== "carrocerias" && filters.carrocerias.length) {
    const body = vehicle.tipoVeiculo === "moto" ? vehicle.tipoMoto : vehicle.tipoCarro
    if (!body || !filters.carrocerias.includes(body)) return false
  }
  if (ignore !== "cambios" && filters.cambios.length && !filters.cambios.includes(vehicle.cambio)) return false
  if (ignore !== "combustiveis" && filters.combustiveis.length && !filters.combustiveis.includes(vehicle.combustivel))
    return false

  const price = getEffectivePrice(vehicle)
  if (filters.precoMin && (!price || price < filters.precoMin)) return false
  if (filters.precoMax && (!price || price > filters.precoMax)) return false
  if (filters.anoMin && vehicle.ano < filters.anoMin) return false
  if (filters.anoMax && vehicle.ano > filters.anoMax) return false
  if (filters.kmMax && vehicle.quilometragem > filters.kmMax) return false
  if (filters.unicoDono && !vehicle.informacoesAdicionais?.unicoDono) return false
  if (filters.oferta && !vehicle.emOferta) return false
  return true
}

export function applyFilters(vehicles: Vehicle[], filters: Filters): Vehicle[] {
  const result = vehicles.filter((v) => matches(v, filters))
  const priceOf = (v: Vehicle) => getEffectivePrice(v)
  switch (filters.ordem) {
    case "preco-menor":
      return result.sort((a, b) => (priceOf(a) ?? Infinity) - (priceOf(b) ?? Infinity))
    case "preco-maior":
      return result.sort((a, b) => (priceOf(b) ?? -1) - (priceOf(a) ?? -1))
    case "ano-novo":
      return result.sort((a, b) => b.ano - a.ano)
    case "km-menor":
      return result.sort((a, b) => a.quilometragem - b.quilometragem)
    default:
      return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }
}

export interface FacetOption {
  value: string
  count: number
}

function countBy(vehicles: Vehicle[], pick: (v: Vehicle) => string | undefined): FacetOption[] {
  const counts = new Map<string, number>()
  for (const v of vehicles) {
    const value = pick(v)?.trim()
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  return Array.from(counts, ([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value, "pt-BR"))
}

export function buildFacets(vehicles: Vehicle[], filters: Filters) {
  const scoped = (key: ListKey | "tipo") => vehicles.filter((v) => matches(v, filters, key))
  const tipoScope = scoped("tipo")
  return {
    tipos: {
      carro: tipoScope.filter((v) => (v.tipoVeiculo ?? "carro") === "carro").length,
      moto: tipoScope.filter((v) => v.tipoVeiculo === "moto").length,
    },
    marcas: countBy(scoped("marcas"), (v) => v.marca),
    carrocerias: countBy(scoped("carrocerias"), (v) => (v.tipoVeiculo === "moto" ? v.tipoMoto : v.tipoCarro)),
    cambios: countBy(scoped("cambios"), (v) => v.cambio),
    combustiveis: countBy(scoped("combustiveis"), (v) => v.combustivel),
    anos: Array.from(new Set(vehicles.map((v) => v.ano))).sort((a, b) => b - a),
  }
}

export type Facets = ReturnType<typeof buildFacets>

export function countActiveFilters(filters: Filters) {
  return (
    (filters.q ? 1 : 0) +
    (filters.tipo ? 1 : 0) +
    filters.marcas.length +
    filters.carrocerias.length +
    filters.cambios.length +
    filters.combustiveis.length +
    (filters.precoMin ? 1 : 0) +
    (filters.precoMax ? 1 : 0) +
    (filters.anoMin ? 1 : 0) +
    (filters.anoMax ? 1 : 0) +
    (filters.kmMax ? 1 : 0) +
    (filters.unicoDono ? 1 : 0) +
    (filters.oferta ? 1 : 0)
  )
}
