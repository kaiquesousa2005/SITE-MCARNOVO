"use client"

import { useEffect, useMemo, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import * as Dialog from "@radix-ui/react-dialog"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { useVehicles } from "@/hooks/use-vehicles"
import {
  applyFilters,
  buildFacets,
  countActiveFilters,
  EMPTY_FILTERS,
  parseFilters,
  serializeFilters,
  SORT_OPTIONS,
  type Filters,
  type SortKey,
} from "@/lib/vehicle-filters"
import { formatCurrency, formatKm } from "@/lib/vehicles"
import { whatsappLink } from "@/lib/site"
import FilterPanel from "@/components/inventory/filter-panel"
import VehicleCard, { VehicleCardSkeleton } from "@/components/site/vehicle-card"
import WhatsAppIcon from "@/components/site/whatsapp-icon"

const PAGE_SIZE = 12

export default function InventoryView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { vehicles, isLoading, error } = useVehicles()

  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams])
  const [search, setSearch] = useState(filters.q)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const update = (next: Partial<Filters>) => {
    const query = serializeFilters({ ...filters, ...next })
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
    setVisibleCount(PAGE_SIZE)
  }

  useEffect(() => {
    setSearch(filters.q)
  }, [filters.q])

  useEffect(() => {
    if (search === filters.q) return
    const timer = setTimeout(() => update({ q: search }), 300)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  const results = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters])
  const facets = useMemo(() => buildFacets(vehicles, filters), [vehicles, filters])
  const activeCount = countActiveFilters(filters)
  const chips = buildChips(filters)

  const clearAll = () => {
    setSearch("")
    update({ ...EMPTY_FILTERS, ordem: filters.ordem })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-10">
      <div className="flex flex-col gap-2 pb-6">
        <h1 className="font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl">Estoque de veículos</h1>
        <p className="text-muted-foreground">
          {isLoading
            ? "Carregando veículos..."
            : `${results.length} ${results.length === 1 ? "veículo encontrado" : "veículos encontrados"} de ${vehicles.length} no estoque`}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="sticky top-28 flex max-h-[calc(100vh-8rem)] flex-col gap-4 overflow-y-auto rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filtros</h2>
              {activeCount > 0 && (
                <button type="button" onClick={clearAll} className="text-sm font-semibold text-primary hover:underline">
                  Limpar ({activeCount})
                </button>
              )}
            </div>
            <FilterPanel filters={filters} facets={facets} onChange={update} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Buscar por marca, modelo ou versão</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por marca, modelo ou versão"
                className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <div className="flex gap-2">
              <MobileFilters filters={filters} facets={facets} onChange={update} onClear={clearAll} activeCount={activeCount} resultCount={results.length} />
              <label className="flex-1 sm:flex-none">
                <span className="sr-only">Ordenar por</span>
                <select
                  value={filters.ordem}
                  onChange={(e) => update({ ordem: e.target.value as SortKey })}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-medium focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {chips.length > 0 && (
            <ul className="flex flex-wrap items-center gap-2" aria-label="Filtros aplicados">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={() => {
                      if (chip.key === "q") setSearch("")
                      update(chip.remove(filters))
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-primary/10 py-1.5 pl-3 pr-2 text-sm font-medium text-primary hover:bg-primary/15"
                  >
                    {chip.label}
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">Remover filtro</span>
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={clearAll} className="px-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
                  Limpar tudo
                </button>
              </li>
            </ul>
          )}

          {error ? (
            <EmptyState title="Não foi possível carregar o estoque" text="Verifique sua conexão e tente novamente em instantes." />
          ) : isLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <VehicleCardSkeleton key={i} />
              ))}
            </div>
          ) : results.length === 0 ? (
            <EmptyState
              title="Nenhum veículo com esses filtros"
              text="Tente remover alguns filtros ou fale com a gente: podemos encontrar o carro que você procura."
              onClear={activeCount > 0 ? clearAll : undefined}
            />
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, visibleCount).map((vehicle, i) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} priority={i < 3} />
                ))}
              </div>
              {visibleCount < results.length && (
                <div className="flex flex-col items-center gap-2 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Mostrando {visibleCount} de {results.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="rounded-lg border bg-background px-6 py-3 text-sm font-semibold hover:bg-muted"
                  >
                    Carregar mais veículos
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function MobileFilters({
  filters,
  facets,
  onChange,
  onClear,
  activeCount,
  resultCount,
}: {
  filters: Filters
  facets: ReturnType<typeof buildFacets>
  onChange: (next: Partial<Filters>) => void
  onClear: () => void
  activeCount: number
  resultCount: number
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex h-11 items-center gap-2 rounded-lg border bg-background px-4 text-sm font-semibold lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filtros
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
              {activeCount}
            </span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 flex max-h-[90vh] flex-col rounded-t-2xl bg-background data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <Dialog.Title className="font-display text-lg font-bold">Filtros</Dialog.Title>
            <div className="flex items-center gap-2">
              {activeCount > 0 && (
                <button type="button" onClick={onClear} className="text-sm font-semibold text-primary">
                  Limpar
                </button>
              )}
              <Dialog.Close className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted" aria-label="Fechar filtros">
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
          </div>
          <Dialog.Description className="sr-only">Refine a busca por tipo, marca, preço, ano e outras características.</Dialog.Description>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <FilterPanel filters={filters} facets={facets} onChange={onChange} />
          </div>
          <div className="border-t p-4">
            <Dialog.Close className="h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground">
              Ver {resultCount} {resultCount === 1 ? "veículo" : "veículos"}
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function EmptyState({ title, text, onClear }: { title: string; text: string; onClear?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-muted/40 px-6 py-16 text-center">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">{text}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {onClear && (
          <button type="button" onClick={onClear} className="rounded-lg border bg-background px-5 py-2.5 text-sm font-semibold hover:bg-muted">
            Limpar filtros
          </button>
        )}
        <a
          href={whatsappLink("Olá! Não encontrei no site o veículo que procuro. Podem me ajudar?")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg bg-success px-5 py-2.5 text-sm font-semibold text-success-foreground"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Encomendar meu carro
        </a>
      </div>
    </div>
  )
}

interface Chip {
  key: string
  label: string
  remove: (f: Filters) => Partial<Filters>
}

function buildChips(f: Filters): Chip[] {
  const chips: Chip[] = []
  if (f.q) chips.push({ key: "q", label: `"${f.q}"`, remove: () => ({ q: "" }) })
  if (f.tipo) chips.push({ key: "tipo", label: f.tipo === "carro" ? "Carros" : "Motos", remove: () => ({ tipo: "" }) })
  const lists = ["marcas", "carrocerias", "cambios", "combustiveis"] as const
  for (const key of lists) {
    for (const value of f[key]) {
      chips.push({ key: `${key}-${value}`, label: value, remove: (cur) => ({ [key]: cur[key].filter((v) => v !== value) }) })
    }
  }
  if (f.precoMin) chips.push({ key: "precoMin", label: `A partir de ${formatCurrency(f.precoMin)}`, remove: () => ({ precoMin: undefined }) })
  if (f.precoMax) chips.push({ key: "precoMax", label: `Até ${formatCurrency(f.precoMax)}`, remove: () => ({ precoMax: undefined }) })
  if (f.anoMin) chips.push({ key: "anoMin", label: `A partir de ${f.anoMin}`, remove: () => ({ anoMin: undefined }) })
  if (f.anoMax) chips.push({ key: "anoMax", label: `Até ${f.anoMax}`, remove: () => ({ anoMax: undefined }) })
  if (f.kmMax) chips.push({ key: "kmMax", label: `Até ${formatKm(f.kmMax)}`, remove: () => ({ kmMax: undefined }) })
  if (f.oferta) chips.push({ key: "oferta", label: "Em oferta", remove: () => ({ oferta: false }) })
  if (f.unicoDono) chips.push({ key: "unicoDono", label: "Único dono", remove: () => ({ unicoDono: false }) })
  return chips
}
