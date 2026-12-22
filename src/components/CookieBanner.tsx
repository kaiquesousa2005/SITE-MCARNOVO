"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Cookie } from "lucide-react"
import { useCookieConsent } from "@/hooks/useCookieConsent"

type OptionalConsent = "analytics" | "marketing" | "preferences"

const OPTIONS: { key: OptionalConsent; label: string; description: string }[] = [
  { key: "analytics", label: "Análise", description: "Entender como o site é usado (Google Analytics)." },
  { key: "marketing", label: "Marketing", description: "Anúncios mais relevantes (Meta Pixel, Google Ads)." },
  { key: "preferences", label: "Preferências", description: "Lembrar suas configurações." },
]

export default function CookieBanner() {
  const { showBanner, acceptAll, acceptNecessary, acceptCustom } = useCookieConsent()
  const [showDetails, setShowDetails] = useState(false)
  const [custom, setCustom] = useState({ necessary: true, analytics: false, marketing: false, preferences: false })
  const pathname = usePathname()

  if (!showBanner || pathname?.startsWith("/admin")) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="cookie-titulo"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border bg-card p-5 text-card-foreground shadow-2xl sm:inset-x-6 sm:bottom-6"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 id="cookie-titulo" className="font-semibold">
              Sua privacidade importa
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Usamos cookies para melhorar sua experiência e medir nossos anúncios. Saiba mais na{" "}
              <Link href="/politica-privacidade" className="font-semibold text-primary hover:underline">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </div>

        {showDetails && (
          <ul className="grid gap-2 sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-lg border bg-muted/50 p-3">
              <input type="checkbox" checked disabled className="mt-0.5 h-4 w-4" id="cookie-necessary" />
              <label htmlFor="cookie-necessary" className="text-sm">
                <span className="font-semibold">Necessários</span>
                <span className="block text-muted-foreground">Essenciais para o site funcionar.</span>
              </label>
            </li>
            {OPTIONS.map((option) => (
              <li key={option.key} className="flex items-start gap-3 rounded-lg border p-3 has-[:checked]:border-primary">
                <input
                  type="checkbox"
                  id={`cookie-${option.key}`}
                  checked={custom[option.key]}
                  onChange={(e) => setCustom((prev) => ({ ...prev, [option.key]: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]"
                />
                <label htmlFor={`cookie-${option.key}`} className="text-sm">
                  <span className="font-semibold">{option.label}</span>
                  <span className="block text-muted-foreground">{option.description}</span>
                </label>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          {showDetails ? (
            <>
              <button
                type="button"
                onClick={() => setShowDetails(false)}
                className="rounded-lg border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={() => acceptCustom(custom)}
                className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Salvar preferências
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowDetails(true)}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                Personalizar
              </button>
              <button
                type="button"
                onClick={acceptNecessary}
                className="rounded-lg border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
              >
                Apenas necessários
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Aceitar todos
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
