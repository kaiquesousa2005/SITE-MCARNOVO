import { Clock, MapPin, Phone } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/site/whatsapp-icon"

export default function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-24 bg-muted/60 py-16 lg:py-24" aria-labelledby="contato-titulo">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-6">
        <div className="flex flex-col gap-6 rounded-2xl bg-background p-6 lg:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Visite a loja</p>
            <h2 id="contato-titulo" className="text-balance font-display text-3xl font-black uppercase italic tracking-tight">
              Estamos te esperando
            </h2>
          </div>
          <ul className="flex flex-col gap-5">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold">{SITE.addressLine}</p>
                <p className="text-sm text-muted-foreground">{SITE.addressRegion}</p>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline">
                  Como chegar
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-0.5 text-sm">
                {SITE.hours.map((h) => (
                  <p key={h.days}>
                    <span className="font-semibold">{h.days}:</span> <span className="text-muted-foreground">{h.time}</span>
                  </p>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-0.5 text-sm">
                <a href={SITE.phoneHref} className="font-semibold hover:text-primary">
                  {SITE.phoneDisplay}
                </a>
                <a href={SITE.mobileHref} className="font-semibold hover:text-primary">
                  {SITE.mobileDisplay}
                </a>
              </div>
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-success px-5 py-3 font-semibold text-success-foreground hover:bg-success/90"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
        </div>
        <div className="min-h-80 overflow-hidden rounded-2xl border bg-background">
          <iframe
            src={SITE.mapsEmbedUrl}
            title="Mapa com a localização da MCAR Veículos"
            className="h-full min-h-80 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
