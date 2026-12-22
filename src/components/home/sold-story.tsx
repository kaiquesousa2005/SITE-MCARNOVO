import Image from "next/image"
import { SITE, whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/site/whatsapp-icon"

export default function SoldStory() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="clientes-titulo">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2 lg:gap-16 lg:px-6">
        <div className="order-2 flex flex-col gap-6 md:order-1">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">+1 sonho realizado</p>
          <h2 id="clientes-titulo" className="text-balance font-display text-3xl font-black uppercase italic tracking-tight lg:text-4xl">
            Cada entrega é uma comemoração
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Na MCAR, a venda só termina quando você sai satisfeito. Acompanhe nossas entregas no Instagram e faça parte dessa
            história você também.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink("Olá! Quero realizar meu sonho do carro novo. Podem me ajudar?")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-success px-5 py-3 font-semibold text-success-foreground transition-colors hover:bg-success/90"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Quero o meu
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center rounded-lg border px-5 py-3 font-semibold hover:bg-muted"
            >
              Ver entregas no {SITE.instagramHandle}
            </a>
          </div>
        </div>
        <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl shadow-xl md:order-2">
          <Image
            src="/images/cliente-vendido.jpg"
            alt="Vendedor da MCAR entregando um Fiat preto com laço vermelho a cliente satisfeito"
            fill
            sizes="(min-width: 768px) 28rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
