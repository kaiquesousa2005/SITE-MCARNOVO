"use client"

import useSWR from "swr"
import { fetchVehicle, fetchVehicles } from "@/lib/vehicles"

const swrOptions = { revalidateOnFocus: false, dedupingInterval: 60_000 }

export function useVehicles() {
  const { data, error, isLoading } = useSWR("vehicles", fetchVehicles, swrOptions)
  return { vehicles: data ?? [], error, isLoading }
}

export function useVehicle(id?: string) {
  const { data, error, isLoading } = useSWR(id ? ["vehicle", id] : null, () => fetchVehicle(id as string), swrOptions)
  return { vehicle: data ?? null, error, isLoading }
}
