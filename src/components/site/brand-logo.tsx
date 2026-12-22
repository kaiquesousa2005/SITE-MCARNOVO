import Image from "next/image"
import { cn } from "@/lib/utils"

export default function BrandLogo({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <span className={cn("relative block shrink-0", className)} style={{ width: size, height: size }}>
      <Image
        src="/images/logo-mcar.png"
        alt="MCAR Veículos"
        fill
        sizes={`${size * 2}px`}
        className="scale-[1.24] object-contain"
        priority
      />
    </span>
  )
}
