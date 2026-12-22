import Link from "next/link"
import { Calendar, Fuel, Gauge, Images, Settings2 } from "lucide-react"
import SafeImage from "@/components/SafeImage"
import type { Vehicle } from "@/types/vehicle"
import { formatCurrency, formatKm, getDiscountPercent, getEffectivePrice } from "@/lib/vehicles"

export default function VehicleCard({ vehicle, priority = false }: { vehicle: Vehicle; priority?: boolean }) {
  const price = getEffectivePrice(vehicle)
  const discount = getDiscountPercent(vehicle)
  const cover = vehicle.imagens[0]

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl hover:shadow-foreground/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {cover ? (
          <SafeImage
            src={cover}
            alt={`${vehicle.marca} ${vehicle.modelo} ${vehicle.ano}`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Sem foto</div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {vehicle.emOferta && (
            <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
              Oferta{discount > 0 ? ` -${discount}%` : ""}
            </span>
          )}
          {vehicle.informacoesAdicionais?.unicoDono && (
            <span className="rounded-md bg-background/95 px-2 py-1 text-xs font-semibold text-foreground">Único dono</span>
          )}
        </div>
        {vehicle.imagens.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-foreground/75 px-2 py-1 text-xs font-medium text-background">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            {vehicle.imagens.length}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{vehicle.marca}</p>
          <h3 className="font-display text-lg font-bold leading-snug">
            <Link href={`/estoque/${vehicle.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {vehicle.modelo}
            </Link>
          </h3>
          {vehicle.versao && <p className="line-clamp-1 text-sm text-muted-foreground">{vehicle.versao}</p>}
        </div>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <dt className="sr-only">Ano</dt>
            <dd>{vehicle.ano}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4 shrink-0" aria-hidden="true" />
            <dt className="sr-only">Quilometragem</dt>
            <dd>{formatKm(vehicle.quilometragem)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <dt className="sr-only">Câmbio</dt>
            <dd className="truncate">{vehicle.cambio}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="h-4 w-4 shrink-0" aria-hidden="true" />
            <dt className="sr-only">Combustível</dt>
            <dd className="truncate">{vehicle.combustivel}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-2 border-t pt-4">
          <div className="flex flex-col">
            {vehicle.emOferta && vehicle.preco && vehicle.precoOferta ? (
              <span className="text-xs text-muted-foreground line-through">{formatCurrency(vehicle.preco)}</span>
            ) : (
              <span className="text-xs text-muted-foreground">Preço à vista</span>
            )}
            <span className="font-display text-xl font-extrabold">{formatCurrency(price)}</span>
          </div>
          <span className="text-sm font-semibold text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            Ver detalhes →
          </span>
        </div>
      </div>
    </article>
  )
}

export function VehicleCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-card" aria-hidden="true">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <div className="flex flex-col gap-3 p-4">
        <div className="h-3 w-16 animate-pulse rounded bg-muted" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-6 w-1/3 animate-pulse rounded bg-muted" />
      </div>
    </div>
  )
}
