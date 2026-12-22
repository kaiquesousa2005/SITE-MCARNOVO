import { Suspense } from "react"
import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import InventoryView from "@/components/inventory/inventory-view"

export const metadata: Metadata = {
  title: "Estoque de seminovos",
  description: "Veja todos os carros e motos seminovos da MCAR Veículos. Filtre por marca, preço, ano, câmbio e combustível.",
}

export default function EstoquePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 text-muted-foreground lg:px-6">Carregando estoque...</div>}>
          <InventoryView />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
