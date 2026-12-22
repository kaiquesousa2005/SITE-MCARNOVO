import Image from "next/image"
import { ShieldCheck, Star, Wallet } from "lucide-react"
import QuickSearch from "@/components/home/quick-search"

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Procedência garantida" },
  { icon: Wallet, label: "Financiamento facilitado" },
  { icon: Star, label: "Mais de 20 anos de mercado" },
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-foreground text-background">
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[46%]">
        <Image
          src="/images/fachada-mcar.jpg"
          alt="Fachada da loja MCAR Veículos em Fortaleza com carros no pátio"
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-foreground/80 lg:bg-gradient-to-r lg:from-foreground lg:via-foreground/30 lg:to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:px-6 lg:pb-20 lg:pt-20">
        <div className="flex max-w-2xl flex-col gap-8">
          <div className="flex animate-fade-up flex-col gap-5">
            <p className="w-fit rounded-full border border-background/25 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-background/80">
              Seminovos revisados · Fortaleza - CE
            </p>
            <h1 className="text-balance font-display text-4xl font-black uppercase italic leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Seu próximo carro <span className="text-primary">está aqui.</span>
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-background/75 lg:text-lg">
              Encontre o veículo ideal em poucos cliques. Filtre por marca, preço e ano, simule o financiamento e fale direto
              com um vendedor pelo WhatsApp.
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <QuickSearch />
          </div>

          <ul className="flex animate-fade-up flex-wrap gap-x-6 gap-y-3 text-sm text-background/80 [animation-delay:300ms]">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
