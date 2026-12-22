"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as Dialog from "@radix-ui/react-dialog"
import { Clock, MapPin, Menu, Phone, X } from "lucide-react"
import BrandLogo from "@/components/site/brand-logo"
import WhatsAppIcon from "@/components/site/whatsapp-icon"
import { SITE, whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/", label: "Início" },
  { href: "/estoque", label: "Estoque" },
  { href: "/estoque?oferta=1", label: "Ofertas" },
  { href: "/simulacao", label: "Financiamento" },
  { href: "/sobre", label: "Sobre a loja" },
  { href: "/#contato", label: "Contato" },
]

function isActive(pathname: string, href: string) {
  const path = href.split("?")[0].split("#")[0]
  if (href.includes("?") || href.includes("#")) return false
  return path === "/" ? pathname === "/" : pathname.startsWith(path)
}

export default function Header() {
  const pathname = usePathname() ?? "/"

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-foreground text-background/80 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs lg:px-6">
          <div className="flex items-center gap-6">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-background">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE.addressLine} · {SITE.addressRegion}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Seg a sex 8h–17h · Sáb 8h–14h
            </span>
          </div>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-background">
            {SITE.instagramHandle}
          </a>
        </div>
      </div>

      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-20 lg:px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="MCAR Veículos - página inicial">
            <BrandLogo size={44} className="lg:h-14 lg:w-14" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-extrabold italic tracking-tight">MCAR Veículos</span>
              <span className="text-xs text-muted-foreground">Seminovos em Fortaleza</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      isActive(pathname, item.href) && "text-primary",
                    )}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted xl:flex"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-md bg-success px-4 py-2.5 text-sm font-semibold text-success-foreground transition-colors hover:bg-success/90 sm:flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </div>
    </header>
  )
}

function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col bg-background shadow-xl data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <Dialog.Title className="font-display text-lg font-extrabold italic">Menu</Dialog.Title>
            <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted" aria-label="Fechar menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Navegação do site MCAR Veículos</Dialog.Description>
          <nav aria-label="Navegação móvel" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Dialog.Close asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "block rounded-md px-3 py-3 text-base font-medium hover:bg-muted",
                        isActive(pathname, item.href) && "bg-muted text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-2 border-t p-5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-success px-4 py-3 font-semibold text-success-foreground"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar no WhatsApp
            </a>
            <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 rounded-md border px-4 py-3 font-semibold">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
