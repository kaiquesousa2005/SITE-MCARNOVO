import { Suspense } from "react"
import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SimulacaoForm from "@/components/SimulacaoForm"

export const metadata: Metadata = {
  title: "Simulação de financiamento",
  description: "Simule o financiamento do seu seminovo na MCAR Veículos e receba as melhores condições pelo WhatsApp.",
}

function SimulacaoLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      <span className="sr-only">Carregando formulário</span>
    </div>
  )
}

export default function SimulacaoPage() {
  return (
    <>
      <Header />
      <main className="bg-muted/40">
        <Suspense fallback={<SimulacaoLoading />}>
          <SimulacaoForm />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
