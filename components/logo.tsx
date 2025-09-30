import Image from "next/image"

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src="/images/labfry-logo.png"
        alt="Labfry"
        width={120}
        height={40}
        className="h-full w-auto object-contain"
        priority
      />
    </div>
  )
}
