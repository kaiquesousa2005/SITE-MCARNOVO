"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import SafeImage from "@/components/SafeImage"
import { cn } from "@/lib/utils"

export default function VehicleGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0)
  const total = images.length

  if (total === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        Fotos em breve
      </div>
    )
  }

  const go = (delta: number) => setIndex((i) => (i + delta + total) % total)

  return (
    <div className="flex flex-col gap-3">
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted"
        role="region"
        aria-roledescription="carrossel"
        aria-label={`Fotos do ${title}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1)
          if (e.key === "ArrowRight") go(1)
        }}
      >
        <SafeImage
          key={images[index]}
          src={images[index]}
          alt={`${title} - foto ${index + 1} de ${total}`}
          fill
          priority={index === 0}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-md hover:bg-background"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-md hover:bg-background"
              aria-label="Próxima foto"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-md bg-foreground/75 px-2.5 py-1 text-xs font-semibold text-background" aria-live="polite">
              {index + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <li key={src + i} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block h-16 w-24 overflow-hidden rounded-lg border-2 transition-opacity",
                  i === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <SafeImage src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
