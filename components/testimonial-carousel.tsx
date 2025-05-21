"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    id: 1,
    name: "Vibe Tech",
    image: "/logos/vibe.webp",
    quote:
      "Negarit Digital's expertise in social media has been instrumental in Vibe Tech's success. Their targeted strategies have not only elevated our brand presence.",
    rating: 5,
  },
  {
    id: 2,
    name: "IKIM Tech Co.",
    image: "/logos/ikim.png",
    quote:
      "We're truly glad to work with you guys, it's such an amazing journey. Your marketing consultation service helped us a lot in the growth of our company's marketing structure and we are really thankful for that.",
    rating: 5,
  },
  {
    id: 3,
    name: "Keshein Store",
    image: "/logos/keshein.jpg",
    quote:
      "Negarit Digital's social media prowess has been a game-changer for Keshein Store. Their strategic approach has not only amplified our brand visibility but also resulted in a substantial surge of high-quality leads.",
    rating: 5,
  },
  {
    id: 4,
    name: "Hulu Store",
    image: "/logos/hulu-addis.png",
    quote:
      "Since working with Negarit Digital, my practice's online presence has exploded! I'm seeing so many new patients finding us through social media",
    rating: 5,
  },
  {
    id: 5,
    name: "DMC Realstate",
    image: "/logos/dmc.webp",
    quote:
      "Negarit Digital's expertise in social media marketing has proven invaluable to DMC Real Estate. Their strategies have significantly enhanced our brand visibility and generated a noticeable increase in qualified leads",
    rating: 5,
  },
]

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((current) => (current === testimonials.length - 1 ? 0 : current + 1))
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1))
    setTimeout(() => setIsAnimating(false), 500)
  }

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay, activeIndex, isAnimating])

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl" ref={containerRef}>
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <div className="bg-charcoal-800/80 backdrop-blur-sm border border-charcoal-700/50 rounded-xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-5 w-5 mr-1",
                        i < testimonial.rating ? "text-yellow fill-yellow" : "text-gray-600",
                      )}
                    />
                  ))}
                </div>
                <blockquote className="text-xl text-gray-300 italic mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4 bg-white/10 backdrop-blur-sm flex items-center justify-center p-1 border border-charcoal-700/50 shadow-inner">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-lg text-white">{testimonial.name}</div>
                    <div className="text-yellow/80">
                      {testimonial.position} {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-2 md:px-6 pointer-events-none">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-charcoal-800/80 backdrop-blur-sm border-charcoal-700/50 text-white hover:bg-yellow hover:text-charcoal pointer-events-auto transform transition-all duration-300 hover:scale-110"
          onClick={prevSlide}
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Previous</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-charcoal-800/80 backdrop-blur-sm border-charcoal-700/50 text-white hover:bg-yellow hover:text-charcoal pointer-events-auto transform transition-all duration-300 hover:scale-110"
          onClick={nextSlide}
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Next</span>
        </Button>
      </div>

      <div className="flex justify-center mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full mx-1 transition-all duration-300",
              index === activeIndex ? "bg-yellow w-6" : "bg-charcoal-700 hover:bg-charcoal-600",
            )}
            onClick={() => {
              if (isAnimating) return
              setIsAnimating(true)
              setActiveIndex(index)
              setTimeout(() => setIsAnimating(false), 500)
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
