"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"

const clientLogos = [
  {
    src: "/logos/safi-honey.png",
    alt: "Safi Honey",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/dmc.webp",
    alt: "DMC Real Estate",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/vibe.webp",
    alt: "VIBE",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/doc.jpg",
    alt: "DOC",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/majestic.jpg",
    alt: "Majestic Interiors",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/bileh-furniture.jpg",
    alt: "Bileh Furniture",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/midnight.jpg",
    alt: "Midnight FX",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/shein.jpg",
    alt: "Shein Addis Ababa",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/mati-perfumes.jpg",
    alt: "Mati Perfumes",
    width: 160,
    height: 80,
  },
  {
    src: "/logos/keshein.jpg",
    alt: "Keshein Store",
    width: 160,
    height: 80,
  },
]

export default function ClientLogos() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Wait for images to load to get correct scrollWidth
    const checkImagesLoaded = () => {
      const scrollWidth = container.scrollWidth
      const clientWidth = container.clientWidth

      // Only scroll if content is wider than container
      if (scrollWidth <= clientWidth) return

      let scrollPosition = 0
      const scrollSpeed = 0.5
      let animationFrameId: number

      const scroll = () => {
        scrollPosition += scrollSpeed

        // Reset position when we've scrolled through half the content
        // (since we have duplicated the logos)
        if (scrollPosition >= scrollWidth / 2) {
          scrollPosition = 0
        }

        if (container) {
          container.scrollLeft = scrollPosition
        }

        animationFrameId = requestAnimationFrame(scroll)
      }

      scroll()

      return () => {
        cancelAnimationFrame(animationFrameId)
      }
    }

    // Start scrolling after a short delay to ensure images are loaded
    const timer = setTimeout(checkImagesLoaded, 500)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="relative overflow-hidden">
      <div ref={containerRef} className="flex items-center space-x-16 overflow-hidden whitespace-nowrap py-6">
        {clientLogos.map((logo, index) => (
          <div
            key={index}
            className="flex-shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src={logo.src || "/placeholder.svg"}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-24 w-auto object-contain" // Increased from h-16 to h-24
            />
          </div>
        ))}
        {/* Duplicate logos for seamless scrolling - add multiple sets for longer scroll */}
        {clientLogos.map((logo, index) => (
          <div
            key={`dup-1-${index}`}
            className="flex-shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src={logo.src || "/placeholder.svg"}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-24 w-auto object-contain" // Increased from h-16 to h-24
            />
          </div>
        ))}
        {clientLogos.map((logo, index) => (
          <div
            key={`dup-2-${index}`}
            className="flex-shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src={logo.src || "/placeholder.svg"}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-24 w-auto object-contain" // Increased from h-16 to h-24
            />
          </div>
        ))}
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10"></div>
    </div>
  )
}
