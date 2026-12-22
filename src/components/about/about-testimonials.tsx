import Image from "next/image"
import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    text: "Maravilha como sempre, sou cliente há mais de 20 anos. Atendimento, qualidade e transparência sempre. Parabéns!",
    author: "Grayson Sales",
  },
  {
    text: "Empresa maravilhosa, com preços justos. Super indico!",
    author: "Joice Lopes",
  },
  {
    text: "Excelente atendimento e carros de qualidade. Recomendo a todos!",
    author: "Carlos Silva",
  },
]

export default function AboutTestimonials() {
  return (
    <section className="bg-secondary py-16 lg:py-24" aria-labelledby="depoimentos-titulo">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-6">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
          <Image
            src="/images/cliente-vendido.jpg"
            alt="Cliente recebendo seu Fiat novo com laço vermelho ao lado do vendedor da MCAR"
            fill
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Depoimentos</p>
            <h2
              id="depoimentos-titulo"
              className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl"
            >
              Quem compra, volta e indica
            </h2>
          </div>

          <ul className="flex flex-col gap-4">
            {TESTIMONIALS.map((item) => (
              <li key={item.author}>
                <figure className="flex flex-col gap-3 rounded-2xl bg-card p-6 shadow-sm">
                  <div className="flex gap-0.5 text-primary" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="text-pretty leading-relaxed">&ldquo;{item.text}&rdquo;</blockquote>
                  <figcaption className="text-sm font-semibold text-muted-foreground">{item.author}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
