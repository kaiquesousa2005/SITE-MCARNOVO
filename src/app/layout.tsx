import type React from "react"
import type { Metadata, Viewport } from "next"
import { Archivo, Inter } from "next/font/google"
import CookieBanner from "@/components/CookieBanner"
import WhatsAppFloat from "@/components/site/whatsapp-float"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap", weight: ["600", "700", "800", "900"], style: ["normal", "italic"] })

export const metadata: Metadata = {
  title: {
    default: "MCAR Veículos | Seminovos em Fortaleza com financiamento facilitado",
    template: "%s | MCAR Veículos",
  },
  description:
    "Há mais de 20 anos vendendo carros e motos seminovos revisados em Fortaleza. Estoque atualizado, filtros completos, financiamento facilitado e aceitamos seu usado na troca.",
  keywords: ["carros seminovos", "seminovos Fortaleza", "financiamento de veículos", "MCAR Veículos", "motos seminovas"],
  icons: { icon: "/images/logo-mcar-circulo.jpg" },
  openGraph: {
    title: "MCAR Veículos | Seminovos em Fortaleza",
    description: "Carros e motos seminovos revisados, com financiamento facilitado e atendimento de quem está há mais de 20 anos no mercado.",
    images: ["/images/fachada-mcar.jpg"],
    locale: "pt_BR",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#1238d4",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${archivo.variable} bg-background`}>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17819096493" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17819096493');
            `,
          }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2102109436925616');
              fbq('track', 'PageView');
              fbq('track', 'ViewContent');
            `,
          }}
        />
        <noscript>
          <div
            style={{
              position: "absolute",
              width: "1px",
              height: "1px",
              overflow: "hidden",
              backgroundImage: "url('https://www.facebook.com/tr?id=2102109436925616&ev=PageView&noscript=1')",
              backgroundRepeat: "no-repeat",
            }}
            role="presentation"
            aria-hidden="true"
          />
        </noscript>
      </head>
      <body className="font-sans">
        <div className="relative">{children}</div>
        <WhatsAppFloat />
        <CookieBanner />
      </body>
    </html>
  )
}
