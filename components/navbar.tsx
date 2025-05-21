"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Mail, Phone, Menu, X } from "lucide-react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const videoSection = document.getElementById("video-section")

    const handleScroll = () => {
      const isScrolled = window.scrollY > 10

      // Check if we're in the video section
      if (videoSection) {
        const rect = videoSection.getBoundingClientRect()
        // If the video section is in view (with some buffer for better UX)
        const isInVideoSection = rect.top < 100 && rect.bottom > 100

        // Hide navbar when in video section, otherwise show based on scroll
        setScrolled(isScrolled)
        setMobileMenuOpen(false)

        // Apply a class to control visibility
        document.body.classList.toggle("hide-navbar", isInVideoSection)
      } else {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  // Add scroll to top functionality when navigating
  const handleNavigation = () => {
    window.scrollTo(0, 0)
    setMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-charcoal-900/80 backdrop-blur-md py-3" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-white flex items-center" onClick={handleNavigation}>
          <Image src="/logo-v8.png" alt="V8 Logo" width={80} height={40} className="h-10 md:h-12 w-auto" priority />
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-white hover:text-yellow transition-colors" onClick={handleNavigation}>
            Home
          </Link>
          <Link href="/about" className="text-white hover:text-yellow transition-colors" onClick={handleNavigation}>
            About Us
          </Link>
          <Link href="/services" className="text-white hover:text-yellow transition-colors" onClick={handleNavigation}>
            Services
          </Link>
          <Link href="/contact" className="text-white hover:text-yellow transition-colors" onClick={handleNavigation}>
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="mailto:negaritagency@gmail.com"
            className="text-white hover:text-yellow"
            onClick={handleNavigation}
          >
            <Mail className="h-5 w-5" />
          </Link>
          <Link href="tel:+251908271805" className="text-white hover:text-yellow" onClick={handleNavigation}>
            <Phone className="h-5 w-5" />
          </Link>
          <Link href="https://t.me/Negaritdigital" className="text-white hover:text-yellow" onClick={handleNavigation}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M22 2L11 13"></path>
              <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
            </svg>
          </Link>
          <button className="md:hidden text-yellow" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-charcoal-800/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-white hover:text-yellow transition-colors py-2" onClick={handleNavigation}>
                Home
              </Link>
              <Link
                href="/about"
                className="text-white hover:text-yellow transition-colors py-2"
                onClick={handleNavigation}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-white hover:text-yellow transition-colors py-2"
                onClick={handleNavigation}
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-yellow transition-colors py-2"
                onClick={handleNavigation}
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
