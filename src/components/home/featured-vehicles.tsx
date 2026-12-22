"use client"

import Link from "next/link"
import { useMemo } from "react"
import { ArrowRight } from "lucide-react"
import { useVehicles } from "@/hooks/use-vehicles"
import VehicleCard, { VehicleCardSkeleton } from "@/components/site/vehicle-card"

export default function FeaturedVehicles() {
  const { vehicles, isLoading, error } = useVehicles()

  const brands = useMemo(() => {
    const counts = new Map<string, number>()
    for (const v of vehicles) if (v.marca) counts.set(v.marca, (counts.get(v.marca) ?? 0) + 1)
    return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
  }, [vehicles])

  const featured = useMemo(() => {
    const highlighted = vehicles.filter((v) => v.destacado)
    return (highlighted.length >= 4 ? highlighted : [...highlighted, ...vehicles.filter((v) => !v.destacado)]).slice(0, 8)
  }, [vehicles])

  const offers = vehicles.filter((v) => v.emOferta).length

  return (
    <section className="bg-muted/60 py-16 lg:py-24" aria-labelledby="destaques-titulo">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-6">
        {brands.length > 0 && (
          <nav aria-label="Navegar por marca" className="-mt-6 flex flex-col gap-3 lg:-mt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Navegue por marca</p>
            <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {brands.map((brand) => (
                <li key={brand.name} className="shrink-0">
                  <Link
                    href={`/estoque?marca=${encodeURIComponent(brand.name)}`}
                    className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >
                    {brand.name}
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{brand.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Estoque atualizado</p>
            <h2 id="destaques-titulo" className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl">
              Veículos em destaque
            </h2>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Selecionados pela nossa equipe. Todos revisados e prontos para transferência.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {offers > 0 && (
              <Link
                href="/estoque?oferta=1"
                className="rounded-lg border border-primary/30 bg-background px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                {offers} {offers === 1 ? "oferta ativa" : "ofertas ativas"}
              </Link>
            )}
            <Link
              href="/estoque"
              className="flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background hover:bg-foreground/90"
            >
              Ver estoque completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {error ? (
          <p className="rounded-xl border bg-background p-8 text-center text-muted-foreground">
            Não foi possível carregar os veículos agora. Tente novamente em instantes.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {isLoading
              ? Array.from({ length: 4 }, (_, i) => <VehicleCardSkeleton key={i} />)
              : featured.map((vehicle, i) => <VehicleCard key={vehicle.id} vehicle={vehicle} priority={i < 2} />)}
          </div>
        )}
      </div>
    </section>
  )
}
