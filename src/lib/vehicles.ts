import { collection, doc, getDoc, getDocs, orderBy, query, type DocumentData } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { Vehicle } from "@/types/vehicle"

function toVehicle(id: string, data: DocumentData): Vehicle {
  return {
    id,
    ...data,
    imagens: Array.isArray(data.imagens) ? data.imagens : [],
    createdAt: data.createdAt?.toDate?.() ?? new Date(),
    updatedAt: data.updatedAt?.toDate?.() ?? new Date(),
  } as Vehicle
}

export async function fetchVehicles(): Promise<Vehicle[]> {
  const snapshot = await getDocs(query(collection(db, "vehicles"), orderBy("createdAt", "desc")))
  return snapshot.docs.map((d) => toVehicle(d.id, d.data()))
}

export async function fetchVehicle(id: string): Promise<Vehicle | null> {
  const snapshot = await getDoc(doc(db, "vehicles", id))
  if (!snapshot.exists()) return null
  return toVehicle(snapshot.id, snapshot.data())
}

export function getEffectivePrice(vehicle: Vehicle): number | undefined {
  if (vehicle.emOferta && vehicle.precoOferta) return vehicle.precoOferta
  return vehicle.preco || undefined
}

export function getDiscountPercent(vehicle: Vehicle): number {
  if (!vehicle.emOferta || !vehicle.preco || !vehicle.precoOferta) return 0
  return Math.round(((vehicle.preco - vehicle.precoOferta) / vehicle.preco) * 100)
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })
const integer = new Intl.NumberFormat("pt-BR")

export function formatCurrency(value?: number) {
  if (!value) return "Consulte"
  return currency.format(value)
}

export function formatKm(value?: number) {
  if (value === undefined || value === null) return "—"
  if (value === 0) return "0 km"
  return `${integer.format(value)} km`
}

export function vehicleTitle(vehicle: Vehicle) {
  return `${vehicle.marca} ${vehicle.modelo}`.trim()
}

export function vehicleWhatsappMessage(vehicle: Vehicle, url?: string) {
  const base = `Olá! Vim pelo site e tenho interesse no ${vehicle.marca} ${vehicle.modelo} ${vehicle.versao ?? ""} ${vehicle.ano}.`
  return url ? `${base.replace(/\s+/g, " ")} Link: ${url}` : base.replace(/\s+/g, " ")
}

export function vehicleSimulationHref(vehicle: Vehicle) {
  const params = new URLSearchParams({
    marca: vehicle.marca,
    modelo: vehicle.modelo,
    versao: vehicle.versao ?? "",
    ano: String(vehicle.ano),
    cor: vehicle.cor || "Não informado",
    preco: String(getEffectivePrice(vehicle) ?? 0),
  })
  return `/simulacao?${params.toString()}`
}
