"use client"

import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"
import { KM_STEPS, PRICE_STEPS, type Facets, type FacetOption, type Filters, type ListKey } from "@/lib/vehicle-filters"
import { formatCurrency } from "@/lib/vehicles"
import { cn } from "@/lib/utils"

interface FilterPanelProps {
  filters: Filters
  facets: Facets
  onChange: (next: Partial<Filters>) => void
}

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"

export default function FilterPanel({ filters, facets, onChange }: FilterPanelProps) {
  const toggle = (key: ListKey, value: string) => {
    const current = filters[key]
    onChange({ [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] } as Partial<Filters>)
  }

  const bodyLabel = filters.tipo === "moto" ? "Estilo da moto" : filters.tipo === "carro" ? "Carroceria" : "Carroceria / estilo"

  return (
    <div className="flex flex-col divide-y">
      <Section title="Tipo de veículo">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1" role="radiogroup" aria-label="Tipo de veículo">
          {(
            [
              { value: "", label: "Todos", count: facets.tipos.carro + facets.tipos.moto },
              { value: "carro", label: "Carros", count: facets.tipos.carro },
              { value: "moto", label: "Motos", count: facets.tipos.moto },
            ] as const
          ).map((tab) => (
            <button
              key={tab.label}
              type="button"
              role="radio"
              aria-checked={filters.tipo === tab.value}
              onClick={() => onChange({ tipo: tab.value, carrocerias: [] })}
              className={cn(
                "flex flex-col items-center rounded-md py-1.5 text-sm font-semibold transition-colors",
                filters.tipo === tab.value ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              <span className="text-xs font-normal text-muted-foreground">{tab.count}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Marca">
        <OptionList options={facets.marcas} selected={filters.marcas} onToggle={(v) => toggle("marcas", v)} collapseAfter={8} />
      </Section>

      <Section title="Preço">
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Mínimo</span>
            <select
              className={selectClass}
              value={filters.precoMin ?? ""}
              onChange={(e) => onChange({ precoMin: e.target.value ? Number(e.target.value) : undefined })}
            >
              <option value="">Sem mínimo</option>
              {PRICE_STEPS.filter((p) => !filters.precoMax || p < filters.precoMax).map((p) => (
                <option key={p} value={p}>
                  {formatCurrency(p)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Máximo</span>
            <select
              className={selectClass}
              value={filters.precoMax ?? ""}
              onChange={(e) => onChange({ precoMax: e.target.value ? Number(e.target.value) : undefined })}
            >
              <option value="">Sem máximo</option>
              {PRICE_STEPS.filter((p) => !filters.precoMin || p > filters.precoMin).map((p) => (
                <option key={p} value={p}>
                  {formatCurrency(p)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Section>

      <Section title="Ano">
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">De</span>
            <select
              className={selectClass}
              value={filters.anoMin ?? ""}
              onChange={(e) => onChange({ anoMin: e.target.value ? Number(e.target.value) : undefined })}
            >
              <option value="">Qualquer</option>
              {facets.anos.filter((a) => !filters.anoMax || a <= filters.anoMax).map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Até</span>
            <select
              className={selectClass}
              value={filters.anoMax ?? ""}
              onChange={(e) => onChange({ anoMax: e.target.value ? Number(e.target.value) : undefined })}
            >
              <option value="">Qualquer</option>
              {facets.anos.filter((a) => !filters.anoMin || a >= filters.anoMin).map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Section>

      <Section title="Quilometragem">
        <select
          className={selectClass}
          aria-label="Quilometragem máxima"
          value={filters.kmMax ?? ""}
          onChange={(e) => onChange({ kmMax: e.target.value ? Number(e.target.value) : undefined })}
        >
          <option value="">Qualquer quilometragem</option>
          {KM_STEPS.map((km) => (
            <option key={km} value={km}>
              Até {new Intl.NumberFormat("pt-BR").format(km)} km
            </option>
          ))}
        </select>
      </Section>

      {facets.carrocerias.length > 0 && (
        <Section title={bodyLabel}>
          <OptionList options={facets.carrocerias} selected={filters.carrocerias} onToggle={(v) => toggle("carrocerias", v)} />
        </Section>
      )}

      {facets.cambios.length > 0 && (
        <Section title="Câmbio">
          <OptionList options={facets.cambios} selected={filters.cambios} onToggle={(v) => toggle("cambios", v)} />
        </Section>
      )}

      {facets.combustiveis.length > 0 && (
        <Section title="Combustível">
          <OptionList options={facets.combustiveis} selected={filters.combustiveis} onToggle={(v) => toggle("combustiveis", v)} />
        </Section>
      )}

      <Section title="Mais filtros">
        <div className="flex flex-col gap-1">
          <CheckRow label="Somente ofertas" checked={filters.oferta} onToggle={() => onChange({ oferta: !filters.oferta })} />
          <CheckRow label="Único dono" checked={filters.unicoDono} onToggle={() => onChange({ unicoDono: !filters.unicoDono })} />
        </div>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-3 py-5 first:pt-0">
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      {children}
    </fieldset>
  )
}

function OptionList({
  options,
  selected,
  onToggle,
  collapseAfter = 6,
}: {
  options: FacetOption[]
  selected: string[]
  onToggle: (value: string) => void
  collapseAfter?: number
}) {
  const [expanded, setExpanded] = useState(false)
  const selectedMissing = selected.filter((s) => !options.some((o) => o.value === s)).map((value) => ({ value, count: 0 }))
  const all = [...options, ...selectedMissing]
  const visible = expanded ? all : all.slice(0, collapseAfter)

  if (all.length === 0) return <p className="text-sm text-muted-foreground">Nenhuma opção disponível</p>

  return (
    <div className="flex flex-col gap-1">
      {visible.map((option) => (
        <CheckRow
          key={option.value}
          label={option.value}
          count={option.count}
          checked={selected.includes(option.value)}
          onToggle={() => onToggle(option.value)}
        />
      ))}
      {all.length > collapseAfter && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-1 flex w-fit items-center gap-1 text-sm font-semibold text-primary"
          aria-expanded={expanded}
        >
          {expanded ? "Mostrar menos" : `Ver todas (${all.length})`}
          <ChevronDown className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

function CheckRow({
  label,
  count,
  checked,
  onToggle,
}: {
  label: string
  count?: number
  checked: boolean
  onToggle: () => void
}) {
  const disabled = count === 0 && !checked
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md px-1.5 py-1.5 text-sm hover:bg-muted",
        disabled && "cursor-not-allowed opacity-50 hover:bg-transparent",
      )}
    >
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onToggle} disabled={disabled} />
      <span
        aria-hidden="true"
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-input transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30",
          checked && "border-primary bg-primary text-primary-foreground",
        )}
      >
        {checked && <Check className="h-3.5 w-3.5" />}
      </span>
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-muted-foreground">{count}</span>}
    </label>
  )
}
