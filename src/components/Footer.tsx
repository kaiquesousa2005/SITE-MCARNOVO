import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import BrandLogo from "@/components/site/brand-logo"
import { SITE } from "@/lib/site"

const LINKS = [
  { href: "/estoque", label: "Estoque completo" },
  { href: "/estoque?tipo=carro", label: "Carros" },
  { href: "/estoque?tipo=moto", label: "Motos" },
  { href: "/estoque?oferta=1", label: "Ofertas" },
  { href: "/simulacao", label: "Simular financiamento" },
  { href: "/sobre", label: "Sobre a MCAR" },
]

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size={52} />
            <span className="font-display text-xl font-extrabold italic">MCAR Veículos</span>
          </div>
          <p className="text-sm leading-relaxed text-background/70">
            Há mais de 20 anos realizando sonhos sobre rodas em Fortaleza. Seminovos revisados, procedência garantida e
            financiamento com os principais bancos.
          </p>
          <div className="flex gap-3 text-sm">
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-background/20 px-3 py-1.5 hover:bg-background/10">
              Instagram
            </a>
            <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-background/20 px-3 py-1.5 hover:bg-background/10">
              Facebook
            </a>
          </div>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">Navegue</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-background/70">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-background">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">Contato</h2>
          <ul className="flex flex-col gap-3 text-sm text-background/70">
            <li>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-background">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {SITE.addressLine}
                  <br />
                  {SITE.addressRegion}
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex gap-2 hover:text-background">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.mobileHref} className="flex gap-2 hover:text-background">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE.mobileDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex gap-2 break-all hover:text-background">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">Horário</h2>
          <ul className="flex flex-col gap-2 text-sm text-background/70">
            {SITE.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {h.days}: <span className="text-background">{h.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <h2 className="mt-2 font-display text-sm font-bold uppercase tracking-wider">Também estamos em</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {SITE.marketplaces.map((m) => (
              <li key={m.name}>
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="block rounded-md bg-background/10 px-3 py-1.5 hover:bg-background/20">
                  {m.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-background/60 md:flex-row md:items-center md:justify-between lg:px-6">
          <p>© {new Date().getFullYear()} MCAR Veículos. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/politica-privacidade" className="hover:text-background">
              Política de privacidade
            </Link>
            <Link href="/termos-uso" className="hover:text-background">
              Termos de uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
