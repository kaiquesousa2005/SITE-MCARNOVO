import Image from "next/image"
import Link from "next/link"
import { Calculator } from "lucide-react"

const STEPS = [
  { title: "Escolha o veículo", text: "Use os filtros do estoque para encontrar o carro ou a moto ideal." },
  { title: "Simule online", text: "Envie seus dados pelo formulário. É rápido e sem compromisso." },
  { title: "Aprovação rápida", text: "Analisamos com vários bancos ao mesmo tempo e buscamos a melhor taxa." },
  { title: "Saia dirigindo", text: "Assinatura, vistoria e entrega com toda a documentação pronta." },
]

const BANKS = [
  { src: "/images/bradesco.png", alt: "Bradesco" },
  { src: "/images/itau.png", alt: "Itaú" },
  { src: "/images/santander.png", alt: "Santander" },
  { src: "/images/pan.png", alt: "Banco Pan" },
  { src: "/images/daycoval.png", alt: "Daycoval" },
  { src: "/images/bv.png", alt: "Banco BV" },
]

export default function Financing() {
  return (
    <section className="bg-foreground py-16 text-background lg:py-24" aria-labelledby="financiamento-titulo">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Financiamento</p>
            <h2 id="financiamento-titulo" className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl">
              Do sonho à chave na mão em 4 passos
            </h2>
            <p className="text-pretty leading-relaxed text-background/70">
              Trabalhamos com os principais bancos do país para aprovar seu crédito com parcelas que cabem no bolso. Aceitamos
              seu usado como entrada.
            </p>
            <Link
              href="/simulacao"
              className="mt-2 flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Simular financiamento
            </Link>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-2xl bg-background/10 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3 bg-foreground p-6">
                <span className="font-display text-sm font-bold text-primary">Passo {index + 1}</span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-background/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-5 border-t border-background/10 pt-10">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-background/60">Bancos parceiros</p>
          <ul className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {BANKS.map((bank) => (
              <li key={bank.alt} className="flex h-16 items-center justify-center rounded-lg bg-background px-4">
                <Image src={bank.src} alt={bank.alt} width={110} height={40} className="h-8 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
