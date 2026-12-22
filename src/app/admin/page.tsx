"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import useSWR, { mutate as globalMutate } from "swr"
import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore"
import {
  Bike,
  Car,
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  Search,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react"
import { db } from "@/lib/firebase"
import { useAuth } from "@/hooks/useAuth"
import ProtectedRoute from "@/components/ProtectedRoute"
import VehicleForm from "@/components/VehicleForm"
import VehicleTypeSelector from "@/components/VehicleTypeSelector"
import type { Vehicle } from "@/types/vehicle"
import { cn } from "@/lib/utils"

const ADMIN_KEY = "admin-vehicles"

async function fetchAdminVehicles(): Promise<Vehicle[]> {
  const snapshot = await getDocs(collection(db, "vehicles"))
  const list = snapshot.docs.map((d) => {
    const data = d.data()
    return {
      id: d.id,
      ...data,
      createdAt: data.createdAt?.toDate?.() || new Date(),
      updatedAt: data.updatedAt?.toDate?.() || new Date(),
    }
  }) as Vehicle[]
  return list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

const money = (value?: number | null) => (value ? `R$ ${value.toLocaleString("pt-BR")}` : "—")

const controlClass =
  "h-11 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"

type StatusFilter = "all" | "destacado" | "oferta" | "normal"
type TypeFilter = "all" | "carro" | "moto"

function OfferModal({
  vehicle,
  onClose,
  onSave,
  onRemove,
}: {
  vehicle: Vehicle
  onClose: () => void
  onSave: (id: string, price: number) => Promise<void>
  onRemove: (id: string) => Promise<void>
}) {
  const [offerPrice, setOfferPrice] = useState(vehicle.precoOferta?.toString() || "")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const price = Number.parseFloat(offerPrice)
  const discount = vehicle.preco && price > 0 ? Math.round((1 - price / vehicle.preco) * 100) : 0

  const save = async () => {
    if (!vehicle.id) return
    if (Number.isNaN(price) || price <= 0) return setError("Informe um preço válido.")
    if (vehicle.preco && price >= vehicle.preco) return setError("O preço de oferta deve ser menor que o preço normal.")
    setBusy(true)
    await onSave(vehicle.id, price)
    setBusy(false)
    onClose()
  }

  const remove = async () => {
    if (!vehicle.id || !window.confirm("Remover a oferta deste veículo?")) return
    setBusy(true)
    await onRemove(vehicle.id)
    setBusy(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" role="dialog" aria-modal="true" aria-labelledby="offer-title">
      <div className="w-full max-w-md rounded-2xl bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 id="offer-title" className="font-semibold">
            Gerenciar oferta
          </h2>
          <button onClick={onClose} className="rounded-md p-1.5 hover:bg-muted" aria-label="Fechar">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-5 p-6">
          <div className="rounded-lg bg-muted px-4 py-3">
            <p className="font-semibold">
              {vehicle.marca} {vehicle.modelo} {vehicle.versao}
            </p>
            <p className="text-sm text-muted-foreground">Preço atual: {money(vehicle.preco)}</p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="offerPrice" className="text-sm font-semibold">
              Preço de oferta (R$)
            </label>
            <input
              id="offerPrice"
              type="number"
              min="0"
              step="100"
              inputMode="numeric"
              value={offerPrice}
              onChange={(e) => {
                setOfferPrice(e.target.value)
                setError("")
              }}
              placeholder="Ex.: 35000"
              className={cn(controlClass, "h-12 text-base")}
            />
            {discount > 0 && (
              <p className="text-sm font-medium text-success">Desconto de {discount}% sobre o preço normal</p>
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {vehicle.emOferta && (
              <button
                onClick={remove}
                disabled={busy}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-destructive hover:bg-destructive/10 sm:mr-auto"
              >
                Remover oferta
              </button>
            )}
            <button onClick={onClose} className="rounded-lg border px-4 py-2.5 text-sm font-semibold hover:bg-muted">
              Cancelar
            </button>
            <button
              onClick={save}
              disabled={busy || !offerPrice}
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {busy ? "Salvando..." : "Salvar oferta"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, active, onClick }: { label: string; value: number; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-col items-start gap-1 rounded-xl border bg-card px-4 py-3 text-left transition-colors hover:border-primary/50",
        active && "border-primary bg-secondary",
      )}
    >
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span className="font-display text-2xl font-black">{value}</span>
    </button>
  )
}

function AdminDashboard() {
  const { logout, user } = useAuth()
  const { data: vehicles = [], isLoading, mutate } = useSWR(ADMIN_KEY, fetchAdminVehicles, { revalidateOnFocus: false })

  const [showForm, setShowForm] = useState(false)
  const [showTypeSelector, setShowTypeSelector] = useState(false)
  const [vehicleType, setVehicleType] = useState<"carro" | "moto">("carro")
  const [editing, setEditing] = useState<Vehicle | null>(null)
  const [offerVehicle, setOfferVehicle] = useState<Vehicle | null>(null)

  const [search, setSearch] = useState("")
  const [marca, setMarca] = useState("")
  const [tipo, setTipo] = useState<TypeFilter>("all")
  const [status, setStatus] = useState<StatusFilter>("all")

  const marcas = useMemo(() => Array.from(new Set(vehicles.map((v) => v.marca))).sort(), [vehicles])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return vehicles.filter((v) => {
      const text = `${v.marca} ${v.modelo} ${v.versao}`.toLowerCase()
      if (term && !text.includes(term)) return false
      if (marca && v.marca !== marca) return false
      if (tipo !== "all" && v.tipoVeiculo !== tipo) return false
      if (status === "destacado" && !v.destacado) return false
      if (status === "oferta" && !v.emOferta) return false
      if (status === "normal" && (v.destacado || v.emOferta)) return false
      return true
    })
  }, [vehicles, search, marca, tipo, status])

  const refreshAll = async () => {
    await mutate()
    globalMutate("vehicles")
  }

  const patchVehicle = async (id: string, data: Record<string, unknown>, local: Partial<Vehicle>) => {
    try {
      await updateDoc(doc(db, "vehicles", id), { ...data, updatedAt: new Date() })
      mutate((list = []) => list.map((v) => (v.id === id ? { ...v, ...local } : v)), { revalidate: false })
      globalMutate("vehicles")
    } catch (error) {
      console.error("Erro ao atualizar veículo:", error)
      alert("Não foi possível salvar a alteração.")
    }
  }

  const handleDelete = async (vehicle: Vehicle) => {
    if (!vehicle.id || !window.confirm(`Excluir ${vehicle.marca} ${vehicle.modelo}? Esta ação não pode ser desfeita.`)) return
    try {
      await deleteDoc(doc(db, "vehicles", vehicle.id))
      mutate((list = []) => list.filter((v) => v.id !== vehicle.id), { revalidate: false })
      globalMutate("vehicles")
    } catch (error) {
      console.error("Erro ao excluir veículo:", error)
      alert("Não foi possível excluir o veículo.")
    }
  }

  const closeForm = () => {
    setShowForm(false)
    setEditing(null)
    setShowTypeSelector(false)
    refreshAll()
  }

  const hasFilters = search || marca || tipo !== "all" || status !== "all"
  const clearFilters = () => {
    setSearch("")
    setMarca("")
    setTipo("all")
    setStatus("all")
  }

  const stats = {
    total: vehicles.length,
    carros: vehicles.filter((v) => v.tipoVeiculo === "carro").length,
    motos: vehicles.filter((v) => v.tipoVeiculo === "moto").length,
    destaque: vehicles.filter((v) => v.destacado).length,
    oferta: vehicles.filter((v) => v.emOferta).length,
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-40 border-b bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-mcar.png" alt="" width={40} height={40} className="h-10 w-10" />
            <div className="leading-tight">
              <p className="font-display font-black uppercase italic">MCAR Admin</p>
              <p className="hidden text-xs text-background/60 sm:block">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-background/80 hover:bg-background/10 hover:text-background sm:flex"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Ver site
            </Link>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg border border-background/20 px-3 py-2 text-sm font-medium hover:bg-background/10"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 lg:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-black uppercase italic">Estoque</h1>
            <p className="text-sm text-muted-foreground">Cadastre, edite e destaque os veículos exibidos no site.</p>
          </div>
          <button
            onClick={() => {
              setEditing(null)
              setShowTypeSelector(true)
            }}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            Adicionar veículo
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <StatCard label="Total" value={stats.total} active={tipo === "all" && status === "all"} onClick={clearFilters} />
          <StatCard label="Carros" value={stats.carros} active={tipo === "carro"} onClick={() => setTipo(tipo === "carro" ? "all" : "carro")} />
          <StatCard label="Motos" value={stats.motos} active={tipo === "moto"} onClick={() => setTipo(tipo === "moto" ? "all" : "moto")} />
          <StatCard label="Em destaque" value={stats.destaque} active={status === "destacado"} onClick={() => setStatus(status === "destacado" ? "all" : "destacado")} />
          <StatCard label="Em oferta" value={stats.oferta} active={status === "oferta"} onClick={() => setStatus(status === "oferta" ? "all" : "oferta")} />
        </div>

        <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="admin-search" className="sr-only">
              Buscar veículo
            </label>
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por marca, modelo ou versão"
              className={cn(controlClass, "w-full pl-9")}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 lg:flex">
            <select aria-label="Marca" value={marca} onChange={(e) => setMarca(e.target.value)} className={controlClass}>
              <option value="">Todas as marcas</option>
              {marcas.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select aria-label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TypeFilter)} className={controlClass}>
              <option value="all">Todos os tipos</option>
              <option value="carro">Carros</option>
              <option value="moto">Motos</option>
            </select>
            <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)} className={controlClass}>
              <option value="all">Todos os status</option>
              <option value="destacado">Em destaque</option>
              <option value="oferta">Em oferta</option>
              <option value="normal">Sem destaque/oferta</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {filtered.length} de {vehicles.length} veículos
          </span>
          {hasFilters && (
            <button onClick={clearFilters} className="font-semibold text-primary hover:underline">
              Limpar filtros
            </button>
          )}
        </div>

        {isLoading ? (
          <ul className="flex flex-col gap-3" aria-busy="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i} className="h-28 animate-pulse rounded-xl bg-card" />
            ))}
          </ul>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
            <Car className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <p className="font-semibold">{vehicles.length === 0 ? "Nenhum veículo cadastrado" : "Nenhum veículo encontrado"}</p>
            <p className="text-sm text-muted-foreground">
              {vehicles.length === 0 ? 'Clique em "Adicionar veículo" para começar.' : "Ajuste a busca ou os filtros."}
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {filtered.map((vehicle) => {
              const cover = vehicle.imagens?.[0]
              return (
                <li key={vehicle.id} className="flex flex-col gap-4 rounded-xl border bg-card p-3 sm:flex-row sm:items-center">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:w-36">
                    {cover ? (
                      <Image src={cover} alt={`${vehicle.marca} ${vehicle.modelo}`} fill sizes="(min-width: 640px) 144px, 100vw" className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground">
                        {vehicle.tipoVeiculo === "moto" ? <Bike className="h-8 w-8" /> : <Car className="h-8 w-8" />}
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {vehicle.destacado && (
                        <span className="flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                          Destaque
                        </span>
                      )}
                      {vehicle.emOferta && (
                        <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                          <Tag className="h-3 w-3" aria-hidden="true" />
                          Oferta
                        </span>
                      )}
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {vehicle.tipoVeiculo === "moto" ? "Moto" : "Carro"}
                      </span>
                    </div>
                    <p className="truncate font-semibold">
                      {vehicle.marca} {vehicle.modelo} <span className="font-normal text-muted-foreground">{vehicle.versao}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.ano} · {Number(vehicle.quilometragem || 0).toLocaleString("pt-BR")} km · {vehicle.cambio} · Cadastrado em{" "}
                      {new Date(vehicle.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>

                  <div className="flex flex-row items-center justify-between gap-4 border-t pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      {vehicle.emOferta && vehicle.precoOferta ? (
                        <>
                          <p className="text-xs text-muted-foreground line-through">{money(vehicle.preco)}</p>
                          <p className="font-display text-lg font-black text-destructive">{money(vehicle.precoOferta)}</p>
                        </>
                      ) : (
                        <p className="font-display text-lg font-black">{money(vehicle.preco)}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => vehicle.id && patchVehicle(vehicle.id, { destacado: !vehicle.destacado }, { destacado: !vehicle.destacado })}
                        className={cn(
                          "rounded-lg p-2 hover:bg-muted",
                          vehicle.destacado ? "text-accent" : "text-muted-foreground",
                        )}
                        aria-label={vehicle.destacado ? "Remover destaque" : "Destacar veículo"}
                        title={vehicle.destacado ? "Remover destaque" : "Destacar"}
                      >
                        <Star className={cn("h-5 w-5", vehicle.destacado && "fill-current")} />
                      </button>
                      <button
                        onClick={() => setOfferVehicle(vehicle)}
                        className={cn("rounded-lg p-2 hover:bg-muted", vehicle.emOferta ? "text-destructive" : "text-muted-foreground")}
                        aria-label="Gerenciar oferta"
                        title="Oferta"
                      >
                        <Tag className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => {
                          setEditing(vehicle)
                          setShowForm(true)
                        }}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-primary"
                        aria-label="Editar veículo"
                        title="Editar"
                      >
                        <Pencil className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(vehicle)}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Excluir veículo"
                        title="Excluir"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </main>

      {showTypeSelector && (
        <VehicleTypeSelector
          onSelect={(type) => {
            setVehicleType(type)
            setShowTypeSelector(false)
            setShowForm(true)
          }}
          onClose={() => setShowTypeSelector(false)}
        />
      )}

      {showForm && (
        <VehicleForm vehicle={editing} onClose={closeForm} vehicleType={editing?.tipoVeiculo || vehicleType} />
      )}

      {offerVehicle && (
        <OfferModal
          vehicle={offerVehicle}
          onClose={() => setOfferVehicle(null)}
          onSave={(id, price) => patchVehicle(id, { precoOferta: price, emOferta: true }, { precoOferta: price, emOferta: true })}
          onRemove={(id) => patchVehicle(id, { precoOferta: null, emOferta: false }, { precoOferta: undefined, emOferta: false })}
        />
      )}
    </div>
  )
}

export default function AdminPage() {
  return (
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  )
}
