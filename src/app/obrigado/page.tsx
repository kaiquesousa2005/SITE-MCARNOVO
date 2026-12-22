import Link from "next/link"
import type { Metadata } from "next"
import { Check } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Obrigado",
  robots: { index: false },
}

export default function Obrigado() {
  return (
    <>
      <Header />
      <main className="flex min-h-[60vh] items-center justify-center bg-muted/40 px-4 py-20">
        <div className="flex max-w-md flex-col items-center gap-5 rounded-2xl border bg-card p-10 text-center shadow-sm">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
            <Check className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="font-display text-3xl font-black uppercase italic">Obrigado!</h1>
          <p className="leading-relaxed text-muted-foreground">
            Recebemos sua mensagem e entraremos em contato em breve pelo WhatsApp.
          </p>
          <Link
            href="/estoque"
            className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Ver estoque
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
