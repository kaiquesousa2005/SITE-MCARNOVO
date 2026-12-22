import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const FACTS = [
  { value: "20+", label: "anos em Fortaleza" },
  { value: "3.000+", label: "veículos entregues" },
  { value: "4,5", label: "nota no Google" },
]

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-foreground text-background" aria-labelledby="sobre-titulo">
      <Image
        src="/images/escritorio-mcar.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/30" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 lg:px-6 lg:py-28">
        <nav aria-label="Trilha de navegação" className="text-sm text-background/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-background">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-background">
              Sobre a loja
            </li>
          </ol>
        </nav>

        <div className="flex max-w-2xl flex-col gap-6 animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">Sobre a MCAR</p>
          <h1
            id="sobre-titulo"
            className="text-balance font-display text-4xl font-black uppercase italic leading-none tracking-tight sm:text-5xl lg:text-6xl"
          >
            Duas décadas realizando <span className="text-primary">sonhos sobre rodas</span>
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-background/75">
            Somos uma loja de bairro que cresceu com a confiança de milhares de famílias cearenses. Cada carro do nosso
            pátio é escolhido a dedo, revisado e entregue com a documentação em dia.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/estoque"
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ver estoque
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contato"
              className="flex items-center gap-2 rounded-lg border border-background/25 px-5 py-3 font-semibold transition-colors hover:bg-background/10"
            >
              Como chegar
            </Link>
          </div>
        </div>

        <dl className="grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl bg-background/15">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 bg-foreground/80 px-4 py-5 backdrop-blur sm:px-6">
              <dt className="order-2 text-xs text-background/65 sm:text-sm">{fact.label}</dt>
              <dd className="order-1 font-display text-2xl font-black italic sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
