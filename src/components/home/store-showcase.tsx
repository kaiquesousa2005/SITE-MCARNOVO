import Image from "next/image"
import Link from "next/link"
import { BadgeCheck, FileCheck2, Handshake, RefreshCcw } from "lucide-react"

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Veículos revisados",
    text: "Cada carro passa por vistoria mecânica e estética antes de chegar ao nosso pátio.",
  },
  {
    icon: FileCheck2,
    title: "Documentação em dia",
    text: "Procedência verificada, laudo cautelar e transferência sem dor de cabeça.",
  },
  {
    icon: RefreshCcw,
    title: "Seu usado na troca",
    text: "Avaliamos seu carro na hora e usamos o valor como entrada no próximo.",
  },
  {
    icon: Handshake,
    title: "Atendimento próximo",
    text: "Mais de 20 anos em Fortaleza atendendo famílias com transparência.",
  },
]

export default function StoreShowcase() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="loja-titulo">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-6">
        <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4">
          <div className="relative col-span-5 row-span-4 overflow-hidden rounded-2xl sm:col-span-3 sm:row-span-6">
            <Image
              src="/images/showroom-mcar.jpg"
              alt="Showroom da MCAR Veículos com Toyota Corolla prata em destaque"
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-3 row-span-2 overflow-hidden rounded-2xl sm:col-span-2 sm:row-span-3">
            <Image
              src="/images/escritorio-mcar.jpg"
              alt="Escritório da MCAR com logo azul iluminado em parede de mármore"
              fill
              sizes="(min-width: 1024px) 20vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="col-span-2 row-span-2 flex flex-col justify-center rounded-2xl bg-primary p-4 text-primary-foreground sm:row-span-3 sm:p-6">
            <p className="font-display text-3xl font-black italic sm:text-5xl">+20</p>
            <p className="text-sm leading-snug text-primary-foreground/85">anos realizando sonhos em Fortaleza</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Por que a MCAR</p>
            <h2 id="loja-titulo" className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl">
              Uma loja de verdade, com gente de verdade
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Venha conhecer nosso showroom na Av. Américo Barreira. Aqui você vê o carro de perto, faz o test drive e sai com
              tudo resolvido no mesmo dia.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>

          <Link href="/sobre" className="w-fit text-sm font-semibold text-primary underline-offset-4 hover:underline">
            Conheça nossa história →
          </Link>
        </div>
      </div>
    </section>
  )
}
