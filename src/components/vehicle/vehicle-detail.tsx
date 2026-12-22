"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Calculator, Check, ChevronLeft, Phone, Share2 } from "lucide-react"
import { useVehicle, useVehicles } from "@/hooks/use-vehicles"
import {
  formatCurrency,
  formatKm,
  getDiscountPercent,
  getEffectivePrice,
  vehicleSimulationHref,
  vehicleTitle,
  vehicleWhatsappMessage,
} from "@/lib/vehicles"
import { SITE, whatsappLink } from "@/lib/site"
import VehicleGallery from "@/components/vehicle/vehicle-gallery"
import VehicleCard from "@/components/site/vehicle-card"
import WhatsAppIcon from "@/components/site/whatsapp-icon"

export default function VehicleDetail({ id }: { id: string }) {
  const { vehicle, isLoading, error } = useVehicle(id)
  const { vehicles } = useVehicles()
  const [copied, setCopied] = useState(false)

  const related = useMemo(() => {
    if (!vehicle) return []
    const price = getEffectivePrice(vehicle) ?? 0
    return vehicles
      .filter((v) => v.id !== vehicle.id && (v.tipoVeiculo ?? "carro") === (vehicle.tipoVeiculo ?? "carro"))
      .map((v) => ({ v, score: (v.marca === vehicle.marca ? 0 : 1) + Math.abs((getEffectivePrice(v) ?? 0) - price) / 100000 }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 4)
      .map(({ v }) => v)
  }, [vehicles, vehicle])

  if (isLoading) return <DetailSkeleton />

  if (error || !vehicle) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Veículo não encontrado</h1>
        <p className="text-muted-foreground">Ele pode já ter sido vendido. Confira outras opções no nosso estoque.</p>
        <Link href="/estoque" className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">
          Ver estoque
        </Link>
      </div>
    )
  }

  const title = vehicleTitle(vehicle)
  const price = getEffectivePrice(vehicle)
  const discount = getDiscountPercent(vehicle)
  const isMoto = vehicle.tipoVeiculo === "moto"

  const specs = [
    { label: "Ano", value: vehicle.ano },
    { label: "Quilometragem", value: formatKm(vehicle.quilometragem) },
    { label: "Câmbio", value: vehicle.cambio },
    { label: "Combustível", value: vehicle.combustivel },
    { label: "Cor", value: vehicle.cor },
    ...(isMoto
      ? [
          { label: "Cilindrada", value: vehicle.cilindrada },
          { label: "Estilo", value: vehicle.tipoMoto },
        ]
      : [
          { label: "Carroceria", value: vehicle.tipoCarro },
          { label: "Motor", value: vehicle.potenciaMotor },
          { label: "Portas", value: vehicle.portas },
          { label: "Direção", value: vehicle.direcao },
        ]),
  ].filter((s) => s.value !== undefined && s.value !== null && s.value !== "")

  const extras = [
    vehicle.informacoesAdicionais?.unicoDono && "Único dono",
    vehicle.informacoesAdicionais?.manualCarro && "Manual do proprietário",
    vehicle.informacoesAdicionais?.chaveReserva && "Chave reserva",
  ].filter(Boolean) as string[]

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      await navigator.share({ title: `${title} ${vehicle.ano} | MCAR Veículos`, url }).catch(() => {})
      return
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const whatsappHref = whatsappLink(vehicleWhatsappMessage(vehicle, typeof window !== "undefined" ? window.location.href : undefined))

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 pb-28 pt-6 lg:px-6 lg:pb-16">
      <div className="flex flex-col gap-6">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/estoque" className="flex items-center gap-1 font-medium hover:text-primary">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Estoque
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-foreground">{title}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
          <div className="flex min-w-0 flex-col gap-10">
            <VehicleGallery images={vehicle.imagens} title={`${title} ${vehicle.ano}`} />

            <section aria-labelledby="ficha-titulo" className="flex flex-col gap-4">
              <h2 id="ficha-titulo" className="font-display text-xl font-bold">
                Ficha técnica
              </h2>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
                {specs.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1 bg-card p-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</dt>
                    <dd className="font-semibold">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {extras.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {extras.map((e) => (
                    <li key={e} className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-sm font-medium text-success">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {e}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {vehicle.descricao && (
              <section aria-labelledby="descricao-titulo" className="flex flex-col gap-3">
                <h2 id="descricao-titulo" className="font-display text-xl font-bold">
                  Sobre este veículo
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{vehicle.descricao}</p>
              </section>
            )}
          </div>

          <aside className="order-first lg:order-none">
            <div className="flex flex-col gap-5 rounded-2xl border bg-card p-6 lg:sticky lg:top-28">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">{vehicle.marca}</p>
                <h1 className="text-balance font-display text-2xl font-black leading-tight lg:text-3xl">
                  {vehicle.modelo} <span className="font-semibold text-muted-foreground">{vehicle.ano}</span>
                </h1>
                {vehicle.versao && <p className="text-muted-foreground">{vehicle.versao}</p>}
              </div>

              <div className="flex flex-col gap-1 border-y py-4">
                {vehicle.emOferta && vehicle.preco && vehicle.precoOferta && (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="line-through">{formatCurrency(vehicle.preco)}</span>
                    {discount > 0 && (
                      <span className="rounded bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground">-{discount}%</span>
                    )}
                  </p>
                )}
                <p className="font-display text-3xl font-black text-foreground lg:text-4xl">{formatCurrency(price)}</p>
                <p className="text-sm text-muted-foreground">
                  {formatKm(vehicle.quilometragem)} · {vehicle.cambio} · {vehicle.combustivel}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-success font-semibold text-success-foreground hover:bg-success/90"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Tenho interesse
                </a>
                <Link
                  href={vehicleSimulationHref(vehicle)}
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Simular financiamento
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <a href={SITE.phoneHref} className="flex h-11 items-center justify-center gap-2 rounded-lg border text-sm font-semibold hover:bg-muted">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Ligar
                  </a>
                  <button
                    type="button"
                    onClick={share}
                    className="flex h-11 items-center justify-center gap-2 rounded-lg border text-sm font-semibold hover:bg-muted"
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span aria-live="polite">{copied ? "Link copiado" : "Compartilhar"}</span>
                  </button>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Aceitamos seu usado na troca. Visite-nos na {SITE.addressLine}.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="similares-titulo" className="flex flex-col gap-6">
          <h2 id="similares-titulo" className="font-display text-2xl font-black uppercase italic tracking-tight">
            Você também pode gostar
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t bg-background/95 p-3 backdrop-blur lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted-foreground">{title}</p>
          <p className="font-display text-lg font-black">{formatCurrency(price)}</p>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center gap-2 rounded-lg bg-success px-4 text-sm font-semibold text-success-foreground"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Tenho interesse
        </a>
      </div>
    </div>
  )
}

function DetailSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:px-6" aria-busy="true">
      <div className="aspect-[4/3] animate-pulse rounded-2xl bg-muted" />
      <div className="flex flex-col gap-4">
        <div className="h-8 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-12 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
      <span className="sr-only">Carregando veículo...</span>
    </div>
  )
}
