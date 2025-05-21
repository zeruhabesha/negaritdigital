import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface QuoteButtonProps {
  className?: string
}

export default function QuoteButton({ className = "" }: QuoteButtonProps) {
  return (
    <Link
      href="/contact"
      className={`group relative inline-flex items-center justify-between rounded-full bg-charcoal-800/80 border border-gray-700 text-white hover:bg-charcoal-700 transition-colors ${className}`}
    >
      <span className="pl-6 pr-16 py-3 text-sm">Get a quote now</span>
      <span className="absolute right-1 flex h-full w-12 items-center justify-center rounded-full bg-yellow">
        <ArrowRight className="h-5 w-5 text-charcoal" />
      </span>
    </Link>
  )
}
