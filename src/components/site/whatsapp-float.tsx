"use client"

import { usePathname } from "next/navigation"
import { whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/site/whatsapp-icon"

export default function WhatsAppFloat() {
  const pathname = usePathname()
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/estoque/")) return null

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a MCAR Veículos no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg shadow-foreground/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-success/40"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
