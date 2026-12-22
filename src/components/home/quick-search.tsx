"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { useVehicles } from "@/hooks/use-vehicles"
import { applyFilters, EMPTY_FILTERS, PRICE_STEPS, serializeFilters, type Filters } from "@/lib/vehicle-filters"
import { formatCurrency } from "@/lib/vehicles"
import { cn } from "@/lib/utils"

const TABS: { value: Filters["tipo"]; label: string }[] = [
  { value: "", label: "Todos" },
  { value: "carro", label: "Carros" },
  { value: "moto", label: "Motos" },
]

const selectClass =
  "h-12 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"

export default function QuickSearch() {
  const router = useRouter()
  const { vehicles, isLoading } = useVehicles()
  const [tipo, setTipo] = useState<Filters["tipo"]>("")
  const [marca, setMarca] = useState("")
  const [precoMax, setPrecoMax] = useState("")
  const [q, setQ] = useState("")

  const filters: Filters = useMemo(
    () => ({
      ...EMPTY_FILTERS,
      tipo,
      q,
      marcas: marca ? [marca] : [],
      precoMax: precoMax ? Number(precoMax) : undefined,
    }),
    [tipo, q, marca, precoMax],
  )

  const brands = useMemo(() => {
    const scoped = tipo ? vehicles.filter((v) => (v.tipoVeiculo ?? "carro") === tipo) : vehicles
    return Array.from(new Set(scoped.map((v) => v.marca).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"))
  }, [vehicles, tipo])

  const count = useMemo(() => applyFilters(vehicles, filters).length, [vehicles, filters])

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const query = serializeFilters(filters)
    router.push(query ? `/estoque?${query}` : "/estoque")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-background p-4 text-foreground shadow-2xl shadow-foreground/40 sm:p-5"
      aria-label="Busca rápida de veículos"
    >
      <div role="radiogroup" aria-label="Tipo de veículo" className="mb-4 flex gap-1 rounded-lg bg-muted p-1">
        {TABS.map((tab) => (
          <button
            key={tab.label}
            type="button"
            role="radio"
            aria-checked={tipo === tab.value}
            onClick={() => {
              setTipo(tab.value)
              setMarca("")
            }}
            className={cn(
              "flex-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors",
              tipo === tab.value ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-xs font-semibold text-muted-foreground">Modelo ou palavra-chave</span>
          <span className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex.: Corolla, Onix, Hilux..."
              className={cn(selectClass, "pl-9")}
            />
          </span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-muted-foreground">Marca</span>
          <select value={marca} onChange={(e) => setMarca(e.target.value)} className={selectClass}>
            <option value="">Todas as marcas</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-muted-foreground">Preço até</span>
          <select value={precoMax} onChange={(e) => setPrecoMax(e.target.value)} className={selectClass}>
            <option value="">Qualquer valor</option>
            {PRICE_STEPS.map((p) => (
              <option key={p} value={p}>
                {formatCurrency(p)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span aria-live="polite">
          {isLoading ? "Buscar veículos" : count === 1 ? "Ver 1 veículo" : `Ver ${count} veículos`}
        </span>
      </button>
    </form>
  )
}
