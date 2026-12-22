import Image from "next/image"
import { BadgeCheck, CreditCard, FileCheck2, Handshake } from "lucide-react"

const COMMITMENTS = [
  {
    icon: BadgeCheck,
    title: "Vistoria antes de anunciar",
    text: "Mecânica, elétrica e estética conferidas. Só entra no pátio o que a gente compraria para a própria família.",
  },
  {
    icon: FileCheck2,
    title: "Documentação sem surpresa",
    text: "Procedência verificada e transferência acompanhada pela nossa equipe do início ao fim.",
  },
  {
    icon: CreditCard,
    title: "Pagamento do seu jeito",
    text: "Financiamento, cartão em até 18x, à vista, carta de crédito e seu usado como entrada.",
  },
  {
    icon: Handshake,
    title: "Atendimento de verdade",
    text: "Você fala com quem conhece cada carro do estoque — antes, durante e depois da compra.",
  },
]

export default function AboutStory() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="historia-titulo">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 lg:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Nossa história</p>
            <h2
              id="historia-titulo"
              className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl"
            >
              Da garagem na Américo Barreira ao showroom que você conhece hoje
            </h2>
            <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                A MCAR Veículos nasceu com uma ideia simples: comprar um carro deve ser uma conquista, não uma dor de
                cabeça. Há mais de 20 anos no mesmo endereço, crescemos indicação por indicação.
              </p>
              <p>
                Hoje nosso estoque reúne de compactos econômicos para o dia a dia a SUVs e picapes para quem precisa de
                espaço e força — todos seminovos, selecionados e revisados.
              </p>
            </div>
          </div>

          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Image
                src="/images/Antes e depois mcar.jpg"
                alt="Comparativo do antes e depois da fachada da MCAR Veículos ao longo dos anos"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-muted-foreground">A evolução da loja ao longo de duas décadas.</figcaption>
          </figure>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-black uppercase italic tracking-tight lg:text-3xl">
            Nosso compromisso com você
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((item) => (
              <li key={item.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
